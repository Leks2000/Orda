import { Link } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

export default function Projects() {
  const projects = useUserStore((s) => s.projects)
  const name = useUserStore((s) => s.user.firstName)
  const tasksByProject = useUserStore((s) => s.tasksByProject)

  const openCount = Object.values(tasksByProject).flat().filter((t) => t.status !== 'done').length

  return (
    <div style={{ padding: 14, paddingBottom: 84 }}>
      <div style={{ fontSize: 14, fontWeight: 700 }}>Nastavnik</div>
      <div style={{ fontSize: 32, lineHeight: 1, marginTop: 14, marginBottom: 8, fontWeight: 700, color: '#111111' }}>Привет, {name}</div>
      <div style={{ color: '#888888', fontSize: 12 }}>{projects.length} активных проекта · {openCount} задач</div>

      <div style={{ marginTop: 12 }}>
        {projects.map((project) => {
          const done = project.done
          const total = project.total || 1
          const progress = Math.round((done / total) * 100)
          return (
            <Link key={project.id} to={`/project/${project.id}`} style={{ display: 'block', background: '#fff', border: '1px solid #E0E0E0', borderRadius: 16, marginBottom: 10, padding: 12, textDecoration: 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ color: '#111111', fontWeight: 700 }}>{project.name}</span>
                <span style={{ border: '1px solid #111111', borderRadius: 20, padding: '3px 10px', fontSize: 11, color: '#888888' }}>{project.total - project.done} задачи</span>
              </div>
              <div style={{ height: 3, borderRadius: 3, background: '#E0E0E0' }}>
                <div style={{ height: 3, borderRadius: 3, width: `${Math.max(6, progress)}%`, background: '#111111' }} />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
