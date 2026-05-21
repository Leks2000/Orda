import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client'

export default function Projects() {
  const [userId, setUserId] = useState(localStorage.getItem('user_id') || '')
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
    <h3>Проекты</h3>
    <input placeholder='user_id' value={userId} onChange={e => { setUserId(e.target.value); localStorage.setItem('user_id', e.target.value) }} />
    <div style={{ marginTop: 10 }}>
      <input placeholder='Название проекта' value={name} onChange={e => setName(e.target.value)} />
      <button onClick={createProject}>+</button>
    </div>
    {projects.map(p => <Link key={p.id} to={`/project/${p.id}`} style={{ display: 'block', border: '1px solid #111', marginTop: 8, padding: 8 }}>{p.name}</Link>)}
  </div>
}
