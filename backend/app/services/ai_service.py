import json
import os

import httpx
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..models import ChatMessage, Project, Task, User


def _build_system_prompt(user: User, tasks: list[Task], projects_by_id: dict[str, Project]) -> str:
    grouped: dict[str, list[Task]] = {}
    for t in tasks:
        grouped.setdefault(t.project_id, []).append(t)

    lines = []
    for project_id, ptasks in grouped.items():
        project_name = projects_by_id.get(project_id).name if projects_by_id.get(project_id) else 'Без проекта'
        lines.append(f'Проект: {project_name}')
        for task in sorted(ptasks, key=lambda x: (x.status, x.position)):
            lines.append(f'- [{task.status}] {task.title} (priority={task.priority}, type={task.type})')

    tasks_dump = '\n'.join(lines) if lines else 'Нет открытых задач'

    return f"""
Ты — личный наставник для соло-разработчика и контент-мейкера.
Имя пользователя: {user.first_name or 'Друг'}
Цель: {user.goal_type}

ТЕКУЩИЕ ПРОЕКТЫ И ЗАДАЧИ:
{tasks_dump}

ПРАВИЛА:
- Отвечай конкретно, без воды
- Знаешь все задачи и проекты пользователя
- Не повторяй одно и то же в разных сообщениях
- Если спрашивают "что делать сейчас" — называй одну конкретную задачу с объяснением
- Если просят разбить задачу — нумерованный список, конкретные шаги
- Тон: прямой, дружеский, без лишней мотивашки
""".strip()


async def _fallback_reply(db: AsyncSession, user_id: str, user_message: str) -> str:
    tasks_res = await db.execute(
        select(Task).where(Task.user_id == user_id, Task.status != 'done').order_by(Task.priority.desc(), Task.position.asc())
    )
    tasks = tasks_res.scalars().all()

    if not tasks:
        return 'Сейчас нет активных задач. Добавь 1 задачу в проект, и я помогу выбрать, с чего начать.'

    top = tasks[0]
    project = await db.get(Project, top.project_id)
    project_name = project.name if project else 'без проекта'

    if 'разбей' in user_message.lower():
        return (
            f'Разбиваем: {top.title}\n'
            '1) Опиши результат в 1 предложении\n'
            '2) Сделай черновик за 25 минут\n'
            '3) Проверь и допили 15 минут\n'
            '4) Отправь/задеплой\n'
            f'Проект: {project_name}.'
        )

    return f'Сейчас делай: {top.title} ({project_name}). Причина: это ближайшая важная задача и она даст максимальный сдвиг сегодня.'


def _resolve_llm_config() -> tuple[str, str, str]:
    openrouter_key = os.getenv('OPENROUTER_API_KEY', '').strip()
    if openrouter_key:
        return (
            openrouter_key,
            os.getenv('OPENROUTER_CHAT_MODEL', 'anthropic/claude-sonnet-4'),
            os.getenv('OPENROUTER_BASE_URL', 'https://openrouter.ai/api/v1'),
        )

    groq_key = os.getenv('GROQ_API_KEY', '').strip()
    if groq_key:
        return (
            groq_key,
            os.getenv('GROQ_CHAT_MODEL', 'llama-3.3-70b-versatile'),
            os.getenv('GROQ_BASE_URL', 'https://api.groq.com/openai/v1'),
        )

    return ('', '', '')


async def ask_mentor(db: AsyncSession, user_id: str, user_message: str) -> str:
    api_key, model, base_url = _resolve_llm_config()

    user = await db.get(User, user_id)
    if not user:
        return 'Не нашёл пользователя. Открой приложение заново через Telegram.'

    tasks_res = await db.execute(select(Task).where(Task.user_id == user_id, Task.status != 'done'))
    tasks = tasks_res.scalars().all()

    project_ids = list({t.project_id for t in tasks})
    projects_by_id: dict[str, Project] = {}
    if project_ids:
        projects_res = await db.execute(select(Project).where(Project.id.in_(project_ids)))
        projects = projects_res.scalars().all()
        projects_by_id = {p.id: p for p in projects}

    history_res = await db.execute(
        select(ChatMessage).where(ChatMessage.user_id == user_id).order_by(ChatMessage.created_at.desc()).limit(20)
    )
    history = list(reversed(history_res.scalars().all()))

    if not api_key:
        return await _fallback_reply(db, user_id, user_message)

    system_prompt = _build_system_prompt(user, tasks, projects_by_id)

    messages = [{'role': 'system', 'content': system_prompt}]
    for m in history:
        messages.append({'role': m.role, 'content': m.content})
    messages.append({'role': 'user', 'content': user_message})

    headers = {
        'Authorization': f'Bearer {api_key}',
        'Content-Type': 'application/json',
    }
    payload = {
        'model': model,
        'messages': messages,
        'temperature': 0.5,
    }

    try:
        async with httpx.AsyncClient(timeout=35.0) as client:
            resp = await client.post(f'{base_url}/chat/completions', headers=headers, json=payload)
            resp.raise_for_status()
            data = resp.json()

        content = data.get('choices', [{}])[0].get('message', {}).get('content')
        if isinstance(content, list):
            content = ''.join([c.get('text', '') for c in content if isinstance(c, dict)])
        if not content:
            return await _fallback_reply(db, user_id, user_message)
        return str(content).strip()
    except Exception:
        return await _fallback_reply(db, user_id, user_message)
