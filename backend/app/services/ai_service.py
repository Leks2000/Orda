from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..models import Project, Task


async def ask_mentor(db: AsyncSession, user_id: str, user_message: str) -> str:
    tasks_res = await db.execute(select(Task).where(Task.user_id == user_id, Task.status != 'done').order_by(Task.priority.desc(), Task.position.asc()))
    tasks = tasks_res.scalars().all()

    if not tasks:
        return 'Сейчас нет активных задач. Добавь 1 задачу в проект, и я помогу выбрать, с чего начать.'

    top = tasks[0]
    project = await db.get(Project, top.project_id)
    project_name = project.name if project else 'без проекта'

    if 'разбей' in user_message.lower():
        return f'Разбиваем: {top.title}\n1) Опиши результат в 1 предложении\n2) Сделай черновик за 25 минут\n3) Проверь и допили 15 минут\n4) Отправь/задеплой\nПроект: {project_name}.'

    return f'Сейчас делай: {top.title} ({project_name}). Причина: это ближайшая важная задача и она даст максимальный сдвиг сегодня.'
