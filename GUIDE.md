# NASTAVNIK — гайд по запуску и деплою

Этот гайд покрывает полный путь: локальный запуск `backend + frontend + bot`, деплой на Railway/Vercel, настройку Telegram Mini App, список ENV-переменных и локальное тестирование через ngrok.

---

## 1) Локальный запуск (backend + frontend + bot)

## 1.1 Подготовка

Требования:
- Python 3.11+
- Node.js 18+ (лучше 20 LTS)
- npm или pnpm
- Redis (локально через Docker или системный сервис)
- Git

Структура проекта:
- `backend/` — FastAPI + aiogram + SQLAlchemy
- `frontend/` — React + Vite + Tailwind

> Ниже команды для macOS/Linux (bash/zsh).

## 1.2 Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Создайте `.env` в `backend/` (пример см. в разделе ENV).

Запуск миграций (если используете Alembic):
```bash
alembic upgrade head
```

Запуск API:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Проверка:
- Swagger: `http://localhost:8000/docs`
- Health-check (если добавите): `http://localhost:8000/health`

## 1.3 Frontend

```bash
cd frontend
npm install
npm run dev
```

По умолчанию Vite поднимет фронт на `http://localhost:5173`.

Убедитесь, что в ENV фронта API URL указывает на локальный backend (`http://localhost:8000`).

## 1.4 Redis (для chat history / state)

Если Redis нужен локально:

```bash
docker run -d --name nastavnik-redis -p 6379:6379 redis:7-alpine
```

## 1.5 Telegram bot (aiogram)

Запуск отдельным процессом:

```bash
cd backend
source .venv/bin/activate
python -m app.bot.bot
```

Если scheduler выделен в отдельный entrypoint:

```bash
python -m app.bot.scheduler
```

Рекомендуемый dev-режим:
- Терминал 1: FastAPI
- Терминал 2: Frontend
- Терминал 3: Bot
- Терминал 4: Scheduler (по необходимости)

---

## 2) Деплой backend на Railway

## 2.1 Что подготовить

В Railway-проекте должны быть сервисы:
- Backend (FastAPI)
- PostgreSQL
- Redis

И переменные окружения (см. раздел ENV).

## 2.2 Конфиг и запуск

Вариант Procfile/Start Command:
- Web command:
```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Если есть `railway.toml`, проверьте, что `startCommand` эквивалентен команде выше.

## 2.3 Миграции в проде

Выполните миграции после первого деплоя:

```bash
alembic upgrade head
```

Практика:
- либо как отдельный one-off job,
- либо в release phase (если используете).

## 2.4 CORS

Добавьте прод-домен фронта в backend CORS:
- `https://<your-frontend>.vercel.app`
- и ваш кастомный домен (если есть).

## 2.5 Проверка backend после деплоя

- Откройте `https://<railway-backend-domain>/docs`
- Проверьте критичные ручки:
  - `/api/auth/telegram`
  - `/api/projects`
  - `/api/chat/history`

---

## 3) Деплой frontend на Vercel

## 3.1 Импорт проекта

1. Зайдите в Vercel → **New Project**.
2. Подключите репозиторий.
3. Root Directory: `frontend`.
4. Framework Preset: `Vite`.

## 3.2 Build settings

Обычно автоматически:
- Build Command: `npm run build`
- Output Directory: `dist`

## 3.3 ENV на Vercel

Минимум:
- `VITE_API_URL=https://<railway-backend-domain>`
- при необходимости: `VITE_TELEGRAM_BOT_USERNAME=<bot_username>`

После изменения ENV — redeploy.

## 3.4 Проверка

- Откройте preview/prod URL
- Проверьте:
  - загрузку проектов,
  - создание задачи,
  - чат,
  - аналитика.

---

## 4) Настройка Telegram бота и Mini App

## 4.1 Создать бота через BotFather

1. В Telegram: `@BotFather` → `/newbot`
2. Получите `BOT_TOKEN`
3. Настройте:
   - имя,
   - username,
   - описание,
   - аватар.

## 4.2 Привязать Mini App

В BotFather:
- `/mybots` → ваш бот → **Bot Settings** → **Menu Button**
- Задайте Web App URL:
  - в dev: URL ngrok
  - в prod: URL Vercel

Важно: URL должен быть `https`.

## 4.3 Auth через initData

На фронте:
- берите `window.Telegram.WebApp.initData`
- отправляйте на `POST /api/auth/telegram`

На backend:
- валидируйте `initData` по токену бота,
- создавайте/обновляйте пользователя.

## 4.4 Поведение Mini App

При старте:

```js
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();
tg.setHeaderColor('#FFFFFF');
tg.setBackgroundColor('#FFFFFF');
```

Для экранов со вложенной навигацией:
- `tg.BackButton.show()`
- `tg.BackButton.onClick(() => navigate('/'))`

## 4.5 Брифинги (утро/вечер)

Scheduler-процесс должен быть запущен постоянно (Railway worker/cron pattern):
- каждый час проверяет пользователей,
- сверяет `briefing_time`/`evening_time`,
- отправляет сообщения через Bot API.

---

## 5) ENV переменные

Ниже рекомендуемый набор.

## 5.1 Backend `.env`

```env
# App
APP_ENV=development
APP_HOST=0.0.0.0
APP_PORT=8000
SECRET_KEY=change_me

# Database
DATABASE_URL=sqlite+aiosqlite:///./nastavnik.db
# Для прода (Railway Postgres), пример:
# DATABASE_URL=postgresql+asyncpg://user:pass@host:5432/dbname

# Redis
REDIS_URL=redis://localhost:6379/0

# Telegram
TELEGRAM_BOT_TOKEN=123456:ABC...
TELEGRAM_BOT_USERNAME=your_bot_username

# OpenRouter
OPENROUTER_API_KEY=sk-or-...
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
OPENROUTER_CHAT_MODEL=anthropic/claude-sonnet-4
OPENROUTER_FAST_MODEL=anthropic/claude-haiku-4-5

# CORS
CORS_ORIGINS=http://localhost:5173,https://<your-frontend>.vercel.app

# Optional
LOG_LEVEL=INFO
TIMEZONE=Europe/Moscow
```

## 5.2 Frontend `.env`

```env
VITE_API_URL=http://localhost:8000
VITE_TELEGRAM_BOT_USERNAME=your_bot_username
```

## 5.3 Railway (prod)

На Railway backend-сервисе:
- `DATABASE_URL` (из PostgreSQL plugin)
- `REDIS_URL` (из Redis plugin)
- `TELEGRAM_BOT_TOKEN`
- `OPENROUTER_API_KEY`
- `CORS_ORIGINS` (включая Vercel-домен)
- остальные app-level переменные при необходимости.

---

## 6) Как тестировать Mini App локально через ngrok

Telegram Mini App требует публичный HTTPS URL. Для локалки стандартно используют ngrok.

## 6.1 Поднять фронт локально

```bash
cd frontend
npm run dev -- --host 0.0.0.0 --port 5173
```

## 6.2 Поднять туннель

```bash
ngrok http 5173
```

Вы получите URL вида:
- `https://abc12345.ngrok-free.app`

## 6.3 Подставить ngrok URL

1. В BotFather → Menu Button / Web App URL вставьте `https://...ngrok-free.app`
2. Если backend локальный, поднимите второй туннель на backend:

```bash
ngrok http 8000
```

3. Обновите `VITE_API_URL` на backend ngrok URL:

```env
VITE_API_URL=https://xyz987.ngrok-free.app
```

4. Перезапустите frontend.

## 6.4 Что проверить в Telegram

- Mini App открывается из меню бота
- `initData` приходит в backend
- `/api/auth/telegram` логинит пользователя
- CRUD задач работает
- Чат отвечает через OpenRouter

## 6.5 Частые проблемы

- **401 auth telegram**: неверная проверка `initData` или неверный bot token.
- **CORS error**: ngrok-домен не добавлен в `CORS_ORIGINS`.
- **Mixed content**: фронт `https`, API `http` — API тоже должен быть `https`.
- **Бот молчит**: процесс бота/шедулера не запущен, либо токен неверный.

---

## Рекомендуемый production checklist

- [ ] Backend на Railway отвечает `/docs`
- [ ] Миграции применены
- [ ] Frontend на Vercel подключен к прод-API
- [ ] Telegram Mini App URL указывает на Vercel
- [ ] `initData` validation включена
- [ ] Redis подключен
- [ ] Scheduler отправляет morning/evening briefings
- [ ] CORS ограничен только нужными доменами
- [ ] Логи и алерты включены


---

## 7) Готовность проекта (оценка по текущему репозиторию)

Ниже — быстрая оценка по фактическому состоянию кода в этом репозитории.

### 7.1 Сводная готовность

- **Backend API:** **78%**
- **Frontend Mini App:** **72%**
- **Telegram Bot + Scheduler:** **62%**
- **AI-интеграция (OpenRouter):** **68%**
- **DevOps/Deploy (Railway+Vercel):** **75%**
- **Тесты и качество:** **55%**

**Итоговая готовность MVP:** **~70%**

### 7.2 Что уже готово

1. **Базовая архитектура есть**
   - Разделены backend/frontend, есть роуты, сервисы, миграции, тесты, deploy-конфиги.

2. **Core API реализовано**
   - Есть `auth`, `users`, `projects`, `tasks`, `chat`, `analytics` роуты.
   - Есть health-check `/health`.

3. **Frontend каркас боеспособен**
   - Страницы `Projects`, `ProjectDetail`, `Chat`, `Analytics` присутствуют.
   - Сборка фронта проходит успешно (`npm run build`).

4. **Ботовая часть стартовая реализована**
   - `/start` и кнопка Web App присутствуют.
   - Есть scheduler-модуль и unit/smoke тесты в репозитории.

### 7.3 Что не дотянуто до production-ready

1. **Telegram auth пока MVP-уровня**
   - В `auth` явно отмечено, что полная hash-проверка `initData` ещё не включена.

2. **Качество/CI пока не закрыты полностью**
   - Тесты не запускаются «из коробки» без установки backend-зависимостей в окружении.

3. **Нужна финализация prod-процессов**
   - Отдельный стабильный процесс под scheduler в Railway.
   - Проверка idempotency брифингов и защиты от дублей.

4. **Нужен финальный hardening**
   - Rate limiting для chat endpoints.
   - Более строгая валидация payload и логирование ошибок в одном формате.

### 7.4 План до 90%+ (коротко)

1. Включить полноценную Telegram `initData` hash-валидацию и e2e-тест.
2. Поднять CI: `pytest + frontend build + lint` на PR.
3. Добавить отдельный railway worker для scheduler и health-check для него.
4. Провести smoke-тест сценария: auth → projects/tasks CRUD → chat → briefing.
5. Зафиксировать release-checklist (DB migrate, CORS, env validation, rollback).
