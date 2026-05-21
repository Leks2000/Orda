import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'

const priorityStyle = {
  high: { border: '1px solid #111', color: '#111' },
  medium: { border: '1px solid #888', color: '#888' },
  low: { border: '1px solid #CCC', color: '#CCC' },
}

export default function TaskItem({ task, onStatus }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { status: task.status },
  })

  const p = priorityStyle[task.priority] || priorityStyle.medium

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        border: isDragging ? '1px solid #111' : '1px solid #E0E0E0',
        borderRadius: 8,
        padding: '8px 10px',
        marginBottom: 8,
        background: '#fff',
        opacity: isDragging ? 0.9 : 1,
      }}
    >
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button {...attributes} {...listeners} style={{ border: '1px solid #111', borderRadius: 4, width: 18, height: 18, background: '#fff' }}>⋮</button>
        <div style={{ flex: 1, textDecoration: task.status === 'done' ? 'line-through' : 'none', color: task.status === 'done' ? '#999' : '#111', fontSize: 12, fontWeight: 600 }}>
          {task.title}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <span style={{ ...p, borderRadius: 20, padding: '2px 8px', fontSize: 10, textTransform: 'uppercase' }}>{task.priority || 'medium'}</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => onStatus(task.id, 'todo')}>todo</button>
          <button onClick={() => onStatus(task.id, 'in_progress')}>in_progress</button>
          <button onClick={() => onStatus(task.id, 'done')}>done</button>
        </div>
      </div>
    </div>
  )
}
