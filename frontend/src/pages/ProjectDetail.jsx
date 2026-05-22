import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

const sections = [{ key: 'now', title: 'СЕЙЧАС', badge: '↑ высокий', tag: 'tag-high' }, { key: 'in_progress', title: 'В РАБОТЕ', badge: '→ средний', tag: 'tag-mid' }, { key: 'done', title: 'ВЫПОЛНЕНО', badge: '', tag: 'tag-mid' }]

export default function ProjectDetail() {
  const { id } = useParams()
  const projects = useUserStore((s) => s.projects)
  const tasksByProject = useUserStore((s) => s.tasksByProject)
  const toggle = useUserStore((s) => s.toggleTaskDone)
  const reminderSettings = useUserStore((s) => s.reminderSettings)
  const updateReminderSettings = useUserStore((s) => s.updateReminderSettings)

  const project = projects.find((p) => p.id === id)
  const tasks = tasksByProject[id] || []

  const grouped = useMemo(() => SECTION_META.map((section) => ({ ...section, items: tasks.filter((task) => task.status === section.key) })), [tasks])
  const done = tasks.filter((t) => t.status === 'done').length
  const open = tasks.length - done

  return (
    <div className='page-shell'>
      <div className='title'>{project?.name || 'ЗАДАЧИ'}</div>

      <div className='stats-grid'>
        <div className='stat-card'><div className='stat-num'>{done}</div><div className='subtle'>выполнено</div></div>
        <div className='stat-card'><div className='stat-num'>{open}</div><div className='subtle'>не выполнено</div></div>
      </div>

      <div className='card'>
        <div className='card-title'>Уведомления</div>
        <div className='notif-grid'>
          <button className={`pill ${reminderSettings.mode === 'global' ? 'active' : ''}`} onClick={() => updateReminderSettings({ mode: 'global' })}>Общий таймер</button>
          <button className={`pill ${reminderSettings.mode === 'task' ? 'active' : ''}`} onClick={() => updateReminderSettings({ mode: 'task' })}>По задачам</button>
        </div>
        {reminderSettings.mode === 'global' ? (
          <label className='subtle'>Каждые <input type='number' min='1' value={reminderSettings.globalHours} onChange={(e) => updateReminderSettings({ globalHours: Number(e.target.value) })} className='inline-input' /> ч</label>
        ) : (
          <label className='subtle'>Каждой задаче: <input type='number' min='5' value={reminderSettings.perTaskMinutes} onChange={(e) => updateReminderSettings({ perTaskMinutes: Number(e.target.value) })} className='inline-input' /> мин</label>
        )}
      </div>

      {grouped.map((section) => (
        <div key={section.key} className='section-block'>
          <div className='section-title'>{section.title}</div>
          {section.badge && <span className='badge'>{section.badge}</span>}
          {section.items.map((task) => (
            <div key={task.id} className='task-card'>
              <button onClick={() => toggle(id, task.id)} className={`check-btn ${task.status === 'done' ? 'done' : ''}`} />
              <div>
                <div className={section.key === 'done' ? 'subtle strike' : ''}>{task.title}</div>
                <span className='type-badge'>{task.type}</span>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
