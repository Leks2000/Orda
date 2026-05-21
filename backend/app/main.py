import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from .routers import auth, chat, projects, tasks, users, analytics

app = FastAPI(title='Nastavnik API')

allowed_origins = os.getenv('CORS_ORIGINS', 'http://localhost:5173').split(',')

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.on_event('startup')
async def on_startup():
    # Keep optional for local bootstrap; in production prefer Alembic migrations.
    if os.getenv('AUTO_CREATE_TABLES', '0') == '1':
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)


app.include_router(auth.router)
app.include_router(users.router)
app.include_router(projects.router)
app.include_router(tasks.router)
app.include_router(chat.router)
app.include_router(analytics.router)


@app.get('/health')
async def health():
    return {'ok': True}
