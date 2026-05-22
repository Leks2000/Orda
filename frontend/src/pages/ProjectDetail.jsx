import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

const sections = [{ key: 'now', title: 'СЕЙЧАС', badge: '↑ высокий', tag: 'tag-high' }, { key: 'in_progress', title: 'В РАБОТЕ', badge: '→ средний', tag: 'tag-mid' }, { key: 'done', title: 'ВЫПОЛНЕНО', badge: '', tag: 'tag-mid' }]

export default function ProjectDetail() {
  const { id } = useParams(); const nav = useNavigate()
  const project = useUserStore((s) => s.projects.find((p) => p.id === id))
  const tasks = useUserStore((s) => s.tasksByProject[id] || [])
  const done = tasks.filter((t) => t.status === 'done').length
  const grouped = useMemo(() => sections.map((s) => ({ ...s, items: tasks.filter((t) => t.status === s.key) })), [tasks])

  return <div className='page-shell'>
    <div className='row'><button className='icon-btn' onClick={() => nav(-1)}>←</button><div className='title'>{project?.name || 'Orda'}</div><button className='icon-btn' onClick={() => nav('/settings/notifications')}>⚙</button></div>
    <div className='stats-grid'><div className='card'><div className='stat-num'>{done}</div><div className='subtle'>выполнено</div></div><div className='card'><div className='stat-num'>{tasks.length - done}</div><div className='subtle'>не выполнено</div></div></div>
    {grouped.map((g) => <div key={g.key} className='section'><div className='row'><div className='section-title'>{g.title}</div>{g.badge && <span className={g.tag}>{g.badge}</span>}</div>{g.items.map((t) => <div className='card task' key={t.id}><button className='check-btn' /><div>{t.title}</div><div>⠿</div></div>)}</div>)}
    <button className='fab'>+</button>
  </div>
}
