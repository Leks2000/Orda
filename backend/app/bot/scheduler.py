import asyncio
import logging
import os
from datetime import datetime, timedelta

from aiogram import Bot
from sqlalchemy import select

from ..database import SessionLocal
from ..models import Briefing, User
from ..services.briefing import generate_briefing

BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN', '')
POLL_INTERVAL_SEC = int(os.getenv('SCHEDULER_POLL_INTERVAL_SEC', '3600'))
WINDOW_MINUTES = int(os.getenv('SCHEDULER_WINDOW_MINUTES', '59'))

logger = logging.getLogger('nastavnik.scheduler')
logging.basicConfig(level=os.getenv('LOG_LEVEL', 'INFO'))


def _hhmm_now_utc() -> str:
    return datetime.utcnow().strftime('%H:%M')


async def _already_sent_recent(db, user_id: str, briefing_type: str) -> bool:
    cutoff = datetime.utcnow() - timedelta(minutes=WINDOW_MINUTES)
    res = await db.execute(
        select(Briefing)
        .where(Briefing.user_id == user_id, Briefing.type == briefing_type, Briefing.sent_at >= cutoff)
        .order_by(Briefing.sent_at.desc())
        .limit(1)
    )
    return res.scalar_one_or_none() is not None


async def _run_tick(bot: Bot):
    now_hhmm = _hhmm_now_utc()
    async with SessionLocal() as db:
        res = await db.execute(select(User))
        users = res.scalars().all()
        logger.info('scheduler tick at %s, users=%s', now_hhmm, len(users))

        for user in users:
            try:
                if user.briefing_time == now_hhmm:
                    if await _already_sent_recent(db, user.id, 'morning'):
                        logger.info('skip morning duplicate user_id=%s', user.id)
                    else:
                        text = await generate_briefing(db, user, 'morning')
                        await bot.send_message(user.telegram_id, text)
                        logger.info('sent morning briefing user_id=%s', user.id)

                if user.evening_time == now_hhmm:
                    if await _already_sent_recent(db, user.id, 'evening'):
                        logger.info('skip evening duplicate user_id=%s', user.id)
                    else:
                        text = await generate_briefing(db, user, 'evening')
                        await bot.send_message(user.telegram_id, text)
                        logger.info('sent evening briefing user_id=%s', user.id)
            except Exception as exc:
                logger.exception('failed scheduler send user_id=%s error=%s', user.id, exc)


async def main():
    if not BOT_TOKEN:
        raise RuntimeError('TELEGRAM_BOT_TOKEN is required for scheduler')

    bot = Bot(token=BOT_TOKEN)
    logger.info('scheduler started, interval=%ss', POLL_INTERVAL_SEC)
    while True:
        try:
            await _run_tick(bot)
        except Exception as exc:
            logger.exception('scheduler tick failed: %s', exc)
        await asyncio.sleep(POLL_INTERVAL_SEC)


if __name__ == '__main__':
    asyncio.run(main())
