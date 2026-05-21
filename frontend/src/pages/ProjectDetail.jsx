import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client'

export default function ProjectDetail() {
  const { id } = useParams()
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const userId = localStorage.getItem('user_id') || ''

  const load = async () => {
    const { data } = await api.get(`/api/projects/${id}/tasks`)
    setTasks(data)
  }

  useEffect(() => { load() }, [id])

  const createTask = async () => {
    if (!title.trim() || !userId) return
    await api.post('/api/tasks', { title, project_id: id, user_id: userId, status: 'todo' })
    setTitle('')
    load()
  }

  const setStatus = async (taskId, status) => {
    await api.patch(`/api/tasks/${taskId}`, { status })
    load()
  }

  return <div style={{ padding: 12 }}>
    <h3>Задачи</h3>
    <input placeholder='Новая задача' value={title} onChange={e => setTitle(e.target.value)} />
    <button onClick={createTask}>Добавить</button>
    {['todo', 'in_progress', 'done'].map(s => <div key={s}><h4>{s}</h4>
      {tasks.filter(t => t.status === s).map(t => <div key={t.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 6 }}>
        {t.title}
        <div>
          {s !== 'todo' && <button onClick={() => setStatus(t.id, 'todo')}>todo</button>}
          {s !== 'in_progress' && <button onClick={() => setStatus(t.id, 'in_progress')}>in_progress</button>}
          {s !== 'done' && <button onClick={() => setStatus(t.id, 'done')}>done</button>}
        </div>
      </div>)}
    </div>)}
  </div>
}
