from datetime import date, datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


class GoalType(str, Enum):
    money = 'money'
    growth = 'growth'
    balance = 'balance'


class TaskStatus(str, Enum):
    todo = 'todo'
    in_progress = 'in_progress'
    done = 'done'


class TaskPriority(str, Enum):
    low = 'low'
    medium = 'medium'
    high = 'high'


class TaskType(str, Enum):
    code = 'code'
    content = 'content'
    business = 'business'
    personal = 'personal'


class TelegramAuthRequest(BaseModel):
    init_data: str


class UserOut(BaseModel):
    id: str
    telegram_id: int
    username: Optional[str] = None
    first_name: Optional[str] = None
    timezone: str
    briefing_time: str
    evening_time: str
    goal_type: GoalType


class UserUpdate(BaseModel):
    timezone: Optional[str] = None
    briefing_time: Optional[str] = None
    evening_time: Optional[str] = None
    goal_type: Optional[GoalType] = None


class ProjectCreate(BaseModel):
    name: str = Field(min_length=1, max_length=128)
    description: Optional[str] = None
    color: str = '#111111'


class ProjectUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=1, max_length=128)
    description: Optional[str] = None
    color: Optional[str] = None
    is_archived: Optional[bool] = None


class ProjectOut(BaseModel):
    id: str
    user_id: str
    name: str
    description: Optional[str] = None
    color: str
    is_archived: bool
    created_at: datetime
    updated_at: datetime


class TaskCreate(BaseModel):
    project_id: str
    user_id: str
    title: str = Field(min_length=1, max_length=256)
    description: Optional[str] = None
    status: TaskStatus = TaskStatus.todo
    priority: TaskPriority = TaskPriority.medium
    type: TaskType = TaskType.code
    position: int = 0
    due_date: Optional[date] = None


class TaskUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=256)
    description: Optional[str] = None
    status: Optional[TaskStatus] = None
    priority: Optional[TaskPriority] = None
    type: Optional[TaskType] = None
    due_date: Optional[date] = None


class TaskOut(BaseModel):
    id: str
    project_id: str
    user_id: str
    title: str
    description: Optional[str] = None
    status: TaskStatus
    priority: TaskPriority
    type: TaskType
    position: int
    due_date: Optional[date] = None
    completed_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime


class ReorderItem(BaseModel):
    id: str
    position: int = Field(ge=0)
    status: TaskStatus


class ChatRequest(BaseModel):
    user_id: str
    message: str = Field(min_length=1, max_length=4000)


class ChatReply(BaseModel):
    reply: str


class ChatMessageOut(BaseModel):
    id: str
    user_id: str
    role: str
    content: str
    created_at: datetime
