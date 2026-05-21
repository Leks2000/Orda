from urllib.parse import parse_qsl
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..database import get_db
from ..models import User
from ..schemas import TelegramAuthRequest

router = APIRouter(prefix='/api/auth', tags=['auth'])


@router.post('/telegram')
async def telegram_auth(payload: TelegramAuthRequest, db: AsyncSession = Depends(get_db)):
    # MVP: parse init_data without full hash verification (to be hardened in production)
    data = dict(parse_qsl(payload.init_data, keep_blank_values=True))
    user_data = data.get('user')
    if not user_data:
        raise HTTPException(status_code=400, detail='init_data does not contain user')

    # very lightweight parser for JSON-like string
    import json
    try:
        tg_user = json.loads(user_data)
    except Exception as exc:
        raise HTTPException(status_code=400, detail='invalid user payload') from exc

    telegram_id = tg_user.get('id')
    if not telegram_id:
        raise HTTPException(status_code=400, detail='telegram id missing')

    res = await db.execute(select(User).where(User.telegram_id == int(telegram_id)))
    user = res.scalar_one_or_none()

    if user is None:
        user = User(
            telegram_id=int(telegram_id),
            username=tg_user.get('username'),
            first_name=tg_user.get('first_name') or 'Друг',
        )
        db.add(user)
    else:
        user.username = tg_user.get('username')
        user.first_name = tg_user.get('first_name') or user.first_name

    await db.commit()
    await db.refresh(user)
    return user
