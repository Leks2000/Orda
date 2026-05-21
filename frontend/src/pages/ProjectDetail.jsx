import { DndContext, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import TaskItem from '../components/TaskItem'
import { useUserStore } from '../store/userStore'

const sections = [
  { key: 'now', label: 'СЕЙЧАС' },
  { key: 'in_progress', label: 'В РАБОТЕ' },
  { key: 'later', label: 'НА ПОТОМ' },
  { key: 'done', label: 'ВЫПОЛНЕНО' },
]

export default function ProjectDetail() {
  const { id } = useParams()
  const tasks = useUserStore((s) => s.tasksByProject[id] || [])
  const setTasks = useUserStore((s) => s.setTasks)
  const [value, setValue] = useState('')
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  const grouped = useMemo(() => sections.map((s) => ({ ...s, items: tasks.filter((t) => t.status === s.key) })), [tasks])

  const onDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = tasks.findIndex((t) => t.id === active.id)
    const newIndex = tasks.findIndex((t) => t.id === over.id)
    setTasks(id, arrayMove(tasks, oldIndex, newIndex))
  }

  const updateStatus = (taskId, status) => setTasks(id, tasks.map((t) => (t.id === taskId ? { ...t, status } : t)))

  const addTask = () => {
    if (!value.trim()) return
    setTasks(id, [{ id: `t-${Date.now()}`, title: value, status: 'now', priority: 'medium', type: 'код' }, ...tasks])
    setValue('')
  }

  return (
    <div className='p-3'>
      <div className='mb-3 flex gap-2'>
        <input className='h-10 flex-1 rounded-xl border border-[#111] px-3 text-[13px]' value={value} onChange={(e) => setValue(e.target.value)} placeholder='Добавить задачу' />
        <button onClick={addTask} className='h-10 rounded-xl bg-[#111] px-3 text-[13px] text-white'>Добавить</button>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        {grouped.map((section) => (
          <section key={section.key} className='mb-3'>
            <h3 className='mb-2 border-b border-[#E0E0E0] pb-1 text-[14px] font-semibold'>{section.label}</h3>
            <SortableContext items={section.items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
              <div className='space-y-2'>
                {section.items.map((task) => (
                  <TaskItem key={task.id} task={task} onStatus={updateStatus} />
                ))}
              </div>
            </SortableContext>
          </section>
        ))}
      </DndContext>
    </div>
  )
}
