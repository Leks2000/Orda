from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..database import get_db
from ..models import ChatMessage
from ..schemas import ChatMessageOut, ChatReply, ChatRequest
from ..services.ai_service import ask_mentor

router = APIRouter(prefix='/api/chat', tags=['chat'])


@router.get('/history', response_model=list[ChatMessageOut])
async def history(user_id: str, db: AsyncSession = Depends(get_db)):
    res = await db.execute(
        select(ChatMessage).where(ChatMessage.user_id == user_id).order_by(ChatMessage.created_at.desc()).limit(50)
    )
    return list(reversed(res.scalars().all()))


@router.post('/message', response_model=ChatReply)
async def message(payload: ChatRequest, db: AsyncSession = Depends(get_db)):
    user_message = ChatMessage(user_id=payload.user_id, role='user', content=payload.message)
    db.add(user_message)
    await db.commit()

    reply = await ask_mentor(db, payload.user_id, payload.message)

    assistant_message = ChatMessage(user_id=payload.user_id, role='assistant', content=reply)
    db.add(assistant_message)
    await db.commit()

    return {'reply': reply}
