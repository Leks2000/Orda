# NASTAVNIK

AI-наставник для соло-девелоперов и контент-мейкеров.

## Что уже в репозитории
- Backend (FastAPI + SQLAlchemy async + базовые CRUD роуты).
- Frontend (React + Vite, каркас страниц).
- Telegram bot (aiogram) с кнопкой открытия Mini App.
- Базовые сервисы `ai_service` и `briefing`.
- Deploy-конфиги для Railway/Vercel.

## Быстрый старт
### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
alembic -c alembic.ini upgrade head
# optional local bootstrap only: AUTO_CREATE_TABLES=1
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Bot
```bash
cd backend
source .venv/bin/activate
python -m app.bot.bot
```

## ENV backend
```env
DATABASE_URL=sqlite+aiosqlite:///./nastavnik.db
TELEGRAM_BOT_TOKEN=
WEBAPP_URL=
OPENROUTER_API_KEY=
TELEGRAM_INITDATA_MAX_AGE_SEC=86400
SCHEDULER_POLL_INTERVAL_SEC=3600
AUTO_CREATE_TABLES=0

```

## Деплой
- Backend: Railway (`backend/railway.toml`).
- Frontend: Vercel (`frontend/`, framework Vite).

## Локальный Mini App через ngrok
```bash
ngrok http 5173
```
Вставьте URL в BotFather → Menu Button → Web App URL.


## Env examples
- Backend: `backend/.env.example`
- Frontend: `frontend/.env.example`
