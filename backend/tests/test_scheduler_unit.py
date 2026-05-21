from datetime import datetime, timedelta
from types import SimpleNamespace

import pytest

from app.bot.scheduler import _already_sent_recent
from app.models import Briefing


class _FakeResult:
    def __init__(self, item):
        self._item = item

    def scalar_one_or_none(self):
        return self._item


class _FakeDB:
    def __init__(self, item):
        self.item = item

    async def execute(self, _query):
        return _FakeResult(self.item)


@pytest.mark.asyncio
async def test_already_sent_recent_true(monkeypatch):
    b = Briefing(user_id='u1', type='morning', content='{}', sent_at=datetime.utcnow() - timedelta(minutes=5))
    db = _FakeDB(b)
    assert await _already_sent_recent(db, 'u1', 'morning') is True


@pytest.mark.asyncio
async def test_already_sent_recent_false():
    db = _FakeDB(None)
    assert await _already_sent_recent(db, 'u1', 'morning') is False
