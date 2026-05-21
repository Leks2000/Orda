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

  const totalTasks = projects.reduce((sum, p) => sum + p.total, 0)

  return (
    <div className='p-3'>
      <header className='mb-3'>
        <div className='text-[14px] font-semibold'>Nastavnik</div>
        <h1 className='mt-2 text-[24px] font-semibold'>Привет, {user.firstName}</h1>
        <p className='text-[13px] text-[#888]'>{projects.length} активных проекта · {totalTasks} задач</p>
      </header>

      <div className='mb-3 flex gap-2'>
        <input className='h-10 flex-1 rounded-xl border border-[#111] px-3 text-[13px]' placeholder='Новый проект' value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={onAdd} className='h-10 w-10 rounded-xl bg-[#111] text-white'>+</button>
      </div>

  const totalOpen = useMemo(() => Object.values(taskCounts).reduce((acc, v) => acc + v, 0), [taskCounts])

  return <div style={{ padding: 12 }}>
    <h3 style={{ margin: 0 }}>Nastavnik</h3>
    <p style={{ color: '#888', fontSize: 12 }}>Привет. {projects.length} проекта · {totalOpen} задач</p>

    <input style={{ width: '100%', marginBottom: 8 }} placeholder='user_id' value={userId} onChange={e => setUserId(e.target.value)} />

    <div style={{ marginTop: 4, display: 'flex', gap: 8 }}>
      <input style={{ flex: 1 }} placeholder='Название проекта' value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={createProject}>+</button>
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
