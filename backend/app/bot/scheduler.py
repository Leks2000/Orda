import asyncio
import os
from datetime import datetime

from aiogram import Bot
from sqlalchemy import select

from ..database import SessionLocal
from ..models import User
from ..services.briefing import generate_briefing

BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN', '')
POLL_INTERVAL_SEC = int(os.getenv('SCHEDULER_POLL_INTERVAL_SEC', '3600'))


def _hhmm_now_utc() -> str:
    return datetime.utcnow().strftime('%H:%M')


async def _run_tick(bot: Bot):
    now_hhmm = _hhmm_now_utc()
    async with SessionLocal() as db:
        res = await db.execute(select(User))
        users = res.scalars().all()

        for user in users:
            if user.briefing_time == now_hhmm:
                text = await generate_briefing(db, user, 'morning')
                await bot.send_message(user.telegram_id, text)
            if user.evening_time == now_hhmm:
                text = await generate_briefing(db, user, 'evening')
                await bot.send_message(user.telegram_id, text)


async def main():
    if not BOT_TOKEN:
        raise RuntimeError('TELEGRAM_BOT_TOKEN is required for scheduler')

    bot = Bot(token=BOT_TOKEN)
    while True:
        try:
            await _run_tick(bot)
        except Exception:
            pass
        await asyncio.sleep(POLL_INTERVAL_SEC)


if __name__ == '__main__':
    asyncio.run(main())
