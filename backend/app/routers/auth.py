import hashlib
import hmac
import json
import os
import time
from urllib.parse import parse_qsl

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..database import get_db
from ..models import User
from ..schemas import TelegramAuthRequest, UserOut

router = APIRouter(prefix='/api/auth', tags=['auth'])


def _validate_telegram_init_data(init_data: str) -> dict:
    bot_token = os.getenv('TELEGRAM_BOT_TOKEN', '')
    if not bot_token:
        raise HTTPException(status_code=500, detail='TELEGRAM_BOT_TOKEN is not configured')

    data = dict(parse_qsl(init_data, keep_blank_values=True))
    incoming_hash = data.pop('hash', None)
    if not incoming_hash:
        raise HTTPException(status_code=400, detail='hash is missing in init_data')

    data_check_string = '\n'.join(f'{k}={v}' for k, v in sorted(data.items()))
    secret_key = hmac.new(b'WebAppData', bot_token.encode(), hashlib.sha256).digest()
    computed_hash = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()

    if not hmac.compare_digest(computed_hash, incoming_hash):
        raise HTTPException(status_code=401, detail='invalid init_data hash')

    auth_date = int(data.get('auth_date', '0'))
    max_age_sec = int(os.getenv('TELEGRAM_INITDATA_MAX_AGE_SEC', '86400'))
    if auth_date <= 0 or (int(time.time()) - auth_date) > max_age_sec:
        raise HTTPException(status_code=401, detail='init_data is expired')

    user_raw = data.get('user')
    if not user_raw:
        raise HTTPException(status_code=400, detail='init_data does not contain user')

    try:
        return json.loads(user_raw)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=400, detail='invalid user payload') from exc


@router.post('/telegram', response_model=UserOut)
async def telegram_auth(payload: TelegramAuthRequest, db: AsyncSession = Depends(get_db)):
    tg_user = _validate_telegram_init_data(payload.init_data)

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
