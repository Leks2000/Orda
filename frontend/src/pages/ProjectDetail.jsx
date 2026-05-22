import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

const SECTION_META = [
  { key: 'now', title: 'СЕЙЧАС', badge: '↑ высокий' },
  { key: 'in_progress', title: 'В РАБОТЕ', badge: '→ средний' },
  { key: 'done', title: 'ВЫПОЛНЕНО' },
]

export default function ProjectDetail() {
  const { id } = useParams()
  const projects = useUserStore((s) => s.projects)
  const tasksByProject = useUserStore((s) => s.tasksByProject)
  const toggle = useUserStore((s) => s.toggleTaskDone)
  const project = projects.find((p) => p.id === id)
  const tasks = tasksByProject[id] || []

  const grouped = useMemo(
    () => SECTION_META.map((section) => {
      const sectionTasks = tasks
        .filter((task) => task.status === section.key)
        .sort((a, b) => Number(a.completed) - Number(b.completed))
      return { ...section, items: sectionTasks }
    }),
    [tasks],
  )

  return (
    <div style={{ padding: 14, paddingBottom: 84, background: '#fff', minHeight: '100vh' }}>
      <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>{project?.name || 'ЗАДАЧИ'}</div>
      {grouped.map((section) => (
        <div key={section.key} style={{ borderTop: '1px solid #E0E0E0', paddingTop: 10, marginBottom: 10 }}>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{section.title}</div>
          {section.badge && <span style={{ background: '#111111', color: '#fff', borderRadius: 20, fontSize: 11, padding: '2px 8px', display: 'inline-block', marginBottom: 8 }}>{section.badge}</span>}
          {section.items.map((task) => (
            <button key={task.id} onClick={() => toggle(id, task.id)} style={{ width: '100%', textAlign: 'left', border: '1px solid #E0E0E0', borderRadius: 12, padding: 10, display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8, background: '#fff', cursor: 'pointer' }}>
              <div style={{ width: 18, height: 18, borderRadius: 6, border: '1px solid #111111', background: task.completed ? '#111111' : '#fff', marginTop: 2 }} />
              <div>
                <div style={{ color: task.completed ? '#888888' : '#111111', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</div>
                <span style={{ marginTop: 6, display: 'inline-block', border: '1px solid #111111', borderRadius: 20, fontSize: 11, color: '#111111', padding: '2px 8px', background: '#fff' }}>{task.type}</span>
              </div>
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
