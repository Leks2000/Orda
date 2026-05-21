def test_health(client):
    r = client.get('/health')
    assert r.status_code == 200
    assert r.json()['ok'] is True


def test_projects_and_tasks_flow(client, user_id):
    r = client.post('/api/projects', params={'user_id': user_id}, json={'name': 'Proj A'})
    assert r.status_code == 200
    project = r.json()

    r = client.get('/api/projects', params={'user_id': user_id})
    assert r.status_code == 200
    assert len(r.json()) >= 1

    r = client.post('/api/tasks', json={'project_id': project['id'], 'user_id': user_id, 'title': 'Task 1'})
    assert r.status_code == 200
    task = r.json()

    r = client.patch(f"/api/tasks/{task['id']}", json={'status': 'done'})
    assert r.status_code == 200
    assert r.json()['status'] == 'done'

    r = client.get(f"/api/projects/{project['id']}/tasks")
    assert r.status_code == 200
    assert len(r.json()) >= 1


def test_chat_and_analytics(client, user_id):
    r = client.post('/api/chat/message', json={'user_id': user_id, 'message': 'что делать сейчас?'})
    assert r.status_code == 200
    assert 'reply' in r.json()

    r = client.get('/api/chat/history', params={'user_id': user_id})
    assert r.status_code == 200
    assert len(r.json()) >= 1

    r = client.get('/api/analytics/overview', params={'user_id': user_id})
    assert r.status_code == 200
    assert 'open_tasks' in r.json()


def test_telegram_auth_invalid_hash(client):
    r = client.post('/api/auth/telegram', json={'init_data': 'auth_date=1&user=%7B%22id%22%3A1%7D&hash=bad'})
    assert r.status_code in (400, 401, 500)
