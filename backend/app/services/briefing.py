import json
import os
from datetime import datetime

import httpx
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..models import Briefing, Project, Task, User


def _build_tasks_context(tasks: list[Task], projects: dict[str, Project]) -> str:
    if not tasks:
        return 'У пользователя нет открытых задач.'

    lines = []
    for t in sorted(tasks, key=lambda x: (x.priority != 'high', x.status, x.position)):
        pname = projects.get(t.project_id).name if projects.get(t.project_id) else 'Без проекта'
        lines.append(f'- {t.title} | проект: {pname} | статус: {t.status} | приоритет: {t.priority}')
    return '\n'.join(lines)


def _resolve_llm_config() -> tuple[str, str, str]:
    openrouter_key = os.getenv('OPENROUTER_API_KEY', '').strip()
    if openrouter_key:
        model = os.getenv('OPENROUTER_BRIEFING_MODEL', os.getenv('OPENROUTER_CHAT_MODEL', 'anthropic/claude-sonnet-4'))
        return openrouter_key, model, os.getenv('OPENROUTER_BASE_URL', 'https://openrouter.ai/api/v1')

    groq_key = os.getenv('GROQ_API_KEY', '').strip()
    if groq_key:
        model = os.getenv('GROQ_BRIEFING_MODEL', os.getenv('GROQ_CHAT_MODEL', 'llama-3.3-70b-versatile'))
        return groq_key, model, os.getenv('GROQ_BASE_URL', 'https://api.groq.com/openai/v1')

    return '', '', ''


async def _generate_with_openrouter(user: User, tasks_context: str, briefing_type: str) -> str:
    api_key, model, base_url = _resolve_llm_config()
    if not api_key:
        return ''

    if briefing_type == 'morning':
        user_prompt = (
            f'Составь утренний брифинг для {user.first_name or "пользователя"} в формате 3 приоритетов.\n'
            'Формат:\n'
            '1. {задача} — {проект}\n   └ {почему именно эта}\n'
            '2. ...\n3. ...\n'
            f'Вечером пришлю итог в {user.evening_time}.\n\n'
            f'Задачи:\n{tasks_context}'
        )
    else:
        user_prompt = (
            f'Составь вечерний итог для {user.first_name or "пользователя"}.\n'
            'Кратко: что закрыто, что перенести на завтра, один фокус на завтра.\n\n'
            f'Задачи:\n{tasks_context}'
        )

    payload = {
        'model': model,
        'messages': [
            {'role': 'system', 'content': 'Ты продуктивный наставник. Пиши конкретно и коротко.'},
            {'role': 'user', 'content': user_prompt},
        ],
        'temperature': 0.4,
    }

    try:
        async with httpx.AsyncClient(timeout=35.0) as client:
            resp = await client.post(
                f'{base_url}/chat/completions',
                headers={'Authorization': f'Bearer {api_key}', 'Content-Type': 'application/json'},
                json=payload,
            )
            resp.raise_for_status()
            data = resp.json()
        content = data.get('choices', [{}])[0].get('message', {}).get('content', '')
        if isinstance(content, list):
            content = ''.join([x.get('text', '') for x in content if isinstance(x, dict)])
        return str(content).strip()
    except Exception:
        return ''


async def generate_briefing(db: AsyncSession, user: User, briefing_type: str) -> str:
    tasks_res = await db.execute(select(Task).where(Task.user_id == user.id, Task.status != 'done'))
    tasks = tasks_res.scalars().all()

    project_ids = list({t.project_id for t in tasks})
    projects = {}
    if project_ids:
        p_res = await db.execute(select(Project).where(Project.id.in_(project_ids)))
        plist = p_res.scalars().all()
        projects = {p.id: p for p in plist}

    tasks_context = _build_tasks_context(tasks, projects)
    generated = await _generate_with_openrouter(user, tasks_context, briefing_type)

    if not generated:
        if briefing_type == 'morning':
            generated = (
                f'🌅 Утро, {user.first_name or "друг"}. Три задачи на сегодня:\n\n'
                '1. Закрыть главный блокер\n'
                '2. Довести задачу в работе до результата\n'
                '3. Сделать один короткий шаг по росту\n\n'
                f'Вечером пришлю итог в {user.evening_time}.'
            )
        else:
            generated = (
                f'🌙 Итог дня, {user.first_name or "друг"}:\n'
                '- Что закрыто: минимум 1 приоритет\n'
                '- Что переносим: 1 конкретная задача\n'
                '- Фокус завтра: 1 действие с утра'
            )

    record = Briefing(
        user_id=user.id,
        type=briefing_type,
        content=json.dumps({'text': generated, 'generated_at': datetime.utcnow().isoformat()}),
    )
    db.add(record)
    await db.commit()
    return generated
