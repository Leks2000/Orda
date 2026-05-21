from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..database import get_db
from ..models import Task
from ..schemas import ReorderItem, TaskCreate, TaskOut, TaskUpdate

router = APIRouter(tags=['tasks'])


@router.get('/api/projects/{project_id}/tasks', response_model=list[TaskOut])
async def list_project_tasks(project_id: str, db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Task).where(Task.project_id == project_id).order_by(Task.status.asc(), Task.position.asc()))
    return res.scalars().all()


@router.post('/api/tasks', response_model=TaskOut)
async def create_task(payload: TaskCreate, db: AsyncSession = Depends(get_db)):
    task = Task(**payload.model_dump())
    db.add(task)
    await db.commit()
    await db.refresh(task)
    return task


@router.patch('/api/tasks/{task_id}', response_model=TaskOut)
async def update_task(task_id: str, payload: TaskUpdate, db: AsyncSession = Depends(get_db)):
    task = await db.get(Task, task_id)
    if not task:
        raise HTTPException(404, detail='task not found')

    data = payload.model_dump(exclude_none=True)
    if 'status' in data and data['status'] == 'done' and task.completed_at is None:
        task.completed_at = datetime.utcnow()
    if 'status' in data and data['status'] != 'done':
        task.completed_at = None

    for k, v in data.items():
        setattr(task, k, v)

    await db.commit()
    await db.refresh(task)
    return task


@router.delete('/api/tasks/{task_id}')
async def delete_task(task_id: str, db: AsyncSession = Depends(get_db)):
    task = await db.get(Task, task_id)
    if not task:
        raise HTTPException(404, detail='task not found')
    await db.delete(task)
    await db.commit()
    return {'ok': True}


@router.patch('/api/tasks/reorder')
async def reorder_tasks(items: list[ReorderItem], db: AsyncSession = Depends(get_db)):
    for item in items:
        task = await db.get(Task, item.id)
        if task:
            task.position = item.position
            task.status = item.status
    await db.commit()
    return {'ok': True}
