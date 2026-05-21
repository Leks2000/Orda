from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..database import get_db
from ..models import Project
from ..schemas import ProjectCreate, ProjectOut, ProjectUpdate

router = APIRouter(prefix='/api/projects', tags=['projects'])


@router.get('', response_model=list[ProjectOut])
async def list_projects(user_id: str, db: AsyncSession = Depends(get_db)):
    res = await db.execute(
        select(Project).where(Project.user_id == user_id, Project.is_archived.is_(False)).order_by(Project.updated_at.desc())
    )
    return res.scalars().all()


@router.post('', response_model=ProjectOut)
async def create_project(payload: ProjectCreate, user_id: str, db: AsyncSession = Depends(get_db)):
    project = Project(user_id=user_id, **payload.model_dump())
    db.add(project)
    await db.commit()
    await db.refresh(project)
    return project


@router.patch('/{project_id}', response_model=ProjectOut)
async def update_project(project_id: str, payload: ProjectUpdate, db: AsyncSession = Depends(get_db)):
    project = await db.get(Project, project_id)
    if not project:
        raise HTTPException(404, detail='project not found')
    for k, v in payload.model_dump(exclude_none=True).items():
        setattr(project, k, v)
    await db.commit()
    await db.refresh(project)
    return project


@router.delete('/{project_id}')
async def archive_project(project_id: str, db: AsyncSession = Depends(get_db)):
    project = await db.get(Project, project_id)
    if not project:
        raise HTTPException(404, detail='project not found')
    project.is_archived = True
    await db.commit()
    return {'ok': True}
