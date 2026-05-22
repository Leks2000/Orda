# Orda — AI Mentor Mini App for Telegram

Orda is a Telegram Mini App for solo builders (developers, creators, indie makers) that combines lightweight project/task management with an AI mentor chat.

## Telegram
- Bot username: [@OrdaVekheBot](https://t.me/OrdaVekheBot)
- Direct bot link: https://t.me/OrdaVekheBot

## Project Overview
Orda is built as a **mini GTD-style app**:
- manage projects and tasks,
- focus on “what to do now”,
- ask an AI mentor for prioritization and breakdowns,
- run as a mobile-first Telegram WebApp.

## Current Features
- **Projects**: list, create, rename, delete (UI/local flow).
- **Tasks**: grouped by status, toggle done/in-progress, reorder controls.
- **Chat mentor**:
  - stores user/assistant messages,
  - sends prompt context with active tasks/projects,
  - uses OpenRouter or Groq (with fallback response logic).
- **Analytics/Settings pages** scaffold.
- **Telegram bot** entrypoint for launching the Mini App.

## Tech Stack
### Frontend
- React
- Vite
- React Router
- Zustand
- Framer Motion

### Backend
- FastAPI
- SQLAlchemy (async)
- Alembic
- HTTPX

### Integrations
- Telegram WebApp
- OpenRouter API
- Groq API
- Railway (backend deploy)
- Vercel (frontend deploy)

## Repository Structure
- `frontend/` — Telegram Mini App UI
- `backend/` — API, models, services, bot, scheduler
- `backend/alembic/` — DB migrations
- `backend/tests/` — backend tests

## Quick Start
### 1) Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
alembic -c alembic.ini upgrade head
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3) Telegram bot
```bash
cd backend
source .venv/bin/activate
python -m app.bot.bot
```

## Environment Variables (backend)
```env
DATABASE_URL=sqlite+aiosqlite:///./nastavnik.db
TELEGRAM_BOT_TOKEN=
WEBAPP_URL=
OPENROUTER_API_KEY=
# Optional alternative to OpenRouter
GROQ_API_KEY=
TELEGRAM_INITDATA_MAX_AGE_SEC=86400
SCHEDULER_POLL_INTERVAL_SEC=3600
```

## Deployment
- Backend: Railway (`backend/railway.toml`)
- Frontend: Vercel (`frontend/`, Vite)

## Local Mini App via ngrok
```bash
ngrok http 5173
```
Then set this URL in **BotFather → Menu Button → Web App URL**.

---

## Suggested GitHub Repository Metadata
### Description
> Telegram Mini App for project/task focus with AI mentor chat (FastAPI + React + Zustand + OpenRouter/Groq).

### Topics
`telegram-mini-app`, `telegram-bot`, `gtd`, `task-manager`, `productivity`, `ai-assistant`, `fastapi`, `react`, `vite`, `zustand`, `sqlalchemy`, `openrouter`, `groq`
