from datetime import datetime, timedelta
from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from ..database import get_db
from ..models import Task

router = APIRouter(prefix='/api/analytics', tags=['analytics'])


@router.get('/overview')
async def overview(user_id: str, db: AsyncSession = Depends(get_db)):
    open_count = await db.scalar(select(func.count()).select_from(Task).where(Task.user_id == user_id, Task.status != 'done'))
    done_7d = await db.scalar(
        select(func.count()).select_from(Task).where(
            Task.user_id == user_id,
            Task.status == 'done',
            Task.completed_at >= datetime.utcnow() - timedelta(days=7),
        )
    )
    oldest = await db.execute(
        select(Task).where(Task.user_id == user_id, Task.status != 'done').order_by(Task.updated_at.asc()).limit(1)
    )
    bottleneck = oldest.scalar_one_or_none()
    return {
        'open_tasks': open_count or 0,
        'streak': min(done_7d or 0, 7),
        'bottleneck': bottleneck.title if bottleneck else 'Нет узкого места',
    }


@router.get('/activity')
async def activity(user_id: str, db: AsyncSession = Depends(get_db)):
    now = datetime.utcnow().date()
    data = []
    for i in range(30):
        day = now - timedelta(days=29 - i)
        next_day = day + timedelta(days=1)
        count = await db.scalar(
            select(func.count()).select_from(Task).where(
                Task.user_id == user_id,
                Task.completed_at >= datetime.combine(day, datetime.min.time()),
                Task.completed_at < datetime.combine(next_day, datetime.min.time()),
            )
        )
        data.append({'day': str(day), 'done': count or 0})
    return data
