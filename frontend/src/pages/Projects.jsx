import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client'
import { useUserStore } from '../store/userStore'

export default function Projects() {
  const userId = useUserStore((s) => s.userId)
  const setUserId = useUserStore((s) => s.setUserId)
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')

  const load = async (id) => {
    if (!id) return
    const { data } = await api.get('/api/projects', { params: { user_id: id } })
    setProjects(data)
  }

  useEffect(() => { load(userId) }, [userId])

  const createProject = async () => {
    if (!name.trim() || !userId) return
    await api.post('/api/projects', { name }, { params: { user_id: userId } })
    setName('')
    load(userId)
  }

  return <div style={{ padding: 12 }}>
    <h3>Nastavnik</h3>
    <input placeholder='user_id' value={userId} onChange={e => setUserId(e.target.value)} />
    <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
      <input style={{ flex: 1 }} placeholder='Название проекта' value={name} onChange={e => setName(e.target.value)} />
      <button onClick={createProject}>+</button>
    </div>
    <div style={{ marginTop: 10 }}>
      {projects.map(p => <Link key={p.id} to={`/project/${p.id}`} style={{ display: 'block', border: '1px solid #111', borderRadius: 12, marginTop: 8, padding: 10 }}>{p.name}</Link>)}
    </div>
  </div>
}
