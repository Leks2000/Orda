import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client'
import { useUserStore } from '../store/userStore'

export default function Projects() {
  const userId = useUserStore((s) => s.userId)
  const setUserId = useUserStore((s) => s.setUserId)
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [taskCounts, setTaskCounts] = useState({})

  const load = async (id) => {
    if (!id) return
    const { data } = await api.get('/api/projects', { params: { user_id: id } })
    setProjects(data)

    const counts = {}
    await Promise.all(data.map(async (p) => {
      const tasks = await api.get(`/api/projects/${p.id}/tasks`)
      counts[p.id] = tasks.data.filter((t) => t.status !== 'done').length
    }))
    setTaskCounts(counts)
  }

  useEffect(() => { load(userId) }, [userId])

  const createProject = async () => {
    if (!name.trim() || !userId) return
    await api.post('/api/projects', { name }, { params: { user_id: userId } })
    setName('')
    load(userId)
  }

  const totalOpen = useMemo(() => Object.values(taskCounts).reduce((acc, v) => acc + v, 0), [taskCounts])

  return <div style={{ padding: 12 }}>
    <h3 style={{ margin: 0, fontSize: 17 }}>Nastavnik</h3>
    <p style={{ color: '#888', fontSize: 12, marginTop: 4 }}>Привет. {projects.length} проекта · {totalOpen} задач</p>

    <input style={{ width: '100%', marginBottom: 8, border: '1px solid #111', borderRadius: 8, padding: '8px 10px' }} placeholder='user_id' value={userId} onChange={e => setUserId(e.target.value)} />

    <div style={{ marginTop: 4, display: 'flex', gap: 8 }}>
      <input style={{ flex: 1, border: '1px solid #111', borderRadius: 8, padding: '8px 10px' }} placeholder='Название проекта' value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={createProject} style={{ border: '1px solid #111', borderRadius: 8, padding: '8px 10px', background: '#111', color: '#fff' }}>+</button>
    </div>

    <div style={{ marginTop: 10 }}>
      {projects.map((p) => (
        <Link key={p.id} to={`/project/${p.id}`} style={{ display: 'block', border: '1px solid #111', borderRadius: 12, marginTop: 8, padding: '10px 12px', color: '#111', textDecoration: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <strong>{p.name}</strong>
            <span style={{ fontSize: 11, color: '#888' }}>{taskCounts[p.id] || 0} задач</span>
          </div>
          <div style={{ height: 3, background: '#E8E8E8', borderRadius: 2 }}>
            <div style={{ width: '45%', height: 3, background: '#111', borderRadius: 2 }} />
          </div>
        </Link>
      ))}
    </div>
  </div>
}
