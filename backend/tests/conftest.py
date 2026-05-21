import os
import uuid

import pytest
from fastapi.testclient import TestClient

os.environ['DATABASE_URL'] = 'sqlite+aiosqlite:///./test_nastavnik.db'
os.environ['CORS_ORIGINS'] = 'http://localhost:5173'

from app.main import app  # noqa: E402
from app.database import Base, engine  # noqa: E402


@pytest.fixture(scope='session', autouse=True)
def setup_db():
    import asyncio

    async def _create():
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all)
            await conn.run_sync(Base.metadata.create_all)

    asyncio.run(_create())
    yield


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def user_id(client):
    # Create user directly through telegram auth is cumbersome in tests due to signed init_data;
    # use DB bootstrap path via direct insert endpoint flow substitute by creating project with given id
    # so here we create a user row through /api/auth by monkey-signed-less path is not available.
    # Minimal approach: create via SQL directly.
    from app.database import SessionLocal
    from app.models import User
    import asyncio

    uid = str(uuid.uuid4())

    async def _insert():
        async with SessionLocal() as db:
            u = User(id=uid, telegram_id=int(uuid.uuid4().int % 10_000_000_000), first_name='Test')
            db.add(u)
            await db.commit()

    asyncio.run(_insert())
    return uid
