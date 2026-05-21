from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from ..database import get_db
from ..models import User
from ..schemas import UserOut, UserUpdate

router = APIRouter(prefix='/api/users', tags=['users'])

@router.get('/me', response_model=UserOut)
async def me(user_id: str, db: AsyncSession = Depends(get_db)):
    return await db.get(User, user_id)

@router.patch('/me', response_model=UserOut)
async def update_me(user_id: str, payload: UserUpdate, db: AsyncSession = Depends(get_db)):
    user = await db.get(User, user_id)
    for k, v in payload.model_dump(exclude_none=True).items(): setattr(user, k, v)
    await db.commit(); await db.refresh(user)
    return user
