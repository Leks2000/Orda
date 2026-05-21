from sqlalchemy.ext.asyncio import AsyncSession

async def generate_morning_briefing(db: AsyncSession, user_id: str) -> str:
    return '1) Критичная задача\n2) Задача в работе\n3) Быстрый wins'
