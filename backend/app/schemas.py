from datetime import date, datetime
from typing import Optional
from pydantic import BaseModel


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
    goal_type: str


class UserUpdate(BaseModel):
    timezone: Optional[str] = None
    briefing_time: Optional[str] = None
    evening_time: Optional[str] = None
    goal_type: Optional[str] = None


class ProjectCreate(BaseModel):
    name: str
    description: Optional[str] = None
    color: str = '#111111'


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    color: Optional[str] = None
    is_archived: Optional[bool] = None


class TaskCreate(BaseModel):
    project_id: str
    user_id: str
    title: str
    description: Optional[str] = None
    priority: str = 'medium'
    type: str = 'code'
    due_date: Optional[date] = None


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    type: Optional[str] = None
    due_date: Optional[date] = None


class ReorderItem(BaseModel):
    id: str
    position: int
    status: str


class ChatRequest(BaseModel):
    user_id: str
    message: str


class ChatReply(BaseModel):
    reply: str


class ChatMessageOut(BaseModel):
    id: str
    user_id: str
    role: str
    content: str
    created_at: datetime
