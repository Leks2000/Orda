import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { DndContext, PointerSensor, useSensor, useSensors, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import api from '../api/client'
import TaskItem from '../components/TaskItem'
import { useUserStore } from '../store/userStore'

const SECTIONS = ['todo', 'in_progress', 'done']

export default function ProjectDetail() {
  const { id } = useParams()
  const userId = useUserStore((s) => s.userId)
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  const load = async () => {
    const { data } = await api.get(`/api/projects/${id}/tasks`)
    setTasks(data)
  }

  const grouped = useMemo(() => sections.map((s) => ({ ...s, items: tasks.filter((t) => t.status === s.key) })), [tasks])

  const bySection = useMemo(() => {
    return SECTIONS.reduce((acc, status) => {
      acc[status] = tasks.filter((t) => t.status === status).sort((a, b) => a.position - b.position)
      return acc
    }, {})
  }, [tasks])

  const createTask = async () => {
    if (!title.trim() || !userId) return
    await api.post('/api/tasks', { title, project_id: id, user_id: userId, status: 'todo', position: bySection.todo.length })
    setTitle('')
    load()
  }

  const updateStatus = (taskId, status) => setTasks(id, tasks.map((t) => (t.id === taskId ? { ...t, status } : t)))

  const addTask = () => {
    if (!value.trim()) return
    setTasks(id, [{ id: `t-${Date.now()}`, title: value, status: 'now', priority: 'medium', type: 'код' }, ...tasks])
    setValue('')
  }

  const persistOrder = async (next) => {
    const payload = []
    SECTIONS.forEach((status) => {
      next.filter((t) => t.status === status).forEach((t, idx) => payload.push({ id: t.id, status, position: idx }))
    })
    await api.patch('/api/tasks/reorder', payload)
  }

  const onDragEnd = async ({ active, over }) => {
    if (!over || active.id === over.id) return
    const oldIndex = tasks.findIndex((t) => t.id === active.id)
    const overTask = tasks.find((t) => t.id === over.id)
    const newIndex = tasks.findIndex((t) => t.id === over.id)
    const movingTask = tasks[oldIndex]

    let next = arrayMove(tasks, oldIndex, newIndex)
    if (overTask && movingTask && movingTask.status !== overTask.status) {
      next = next.map((t) => (t.id === movingTask.id ? { ...t, status: overTask.status } : t))
    }
    setTasks(next)
    await persistOrder(next)
    await load()
  }

  return <div style={{ padding: 12 }}>
    <h3>Задачи проекта</h3>
    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input style={{ flex: 1 }} placeholder='Новая задача' value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={createTask}>Добавить</button>
    </div>

    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      {SECTIONS.map((status) => (
        <div key={status} style={{ marginBottom: 14 }}>
          <h4 style={{ textTransform: 'uppercase', fontSize: 12 }}>{status}</h4>
          <SortableContext items={bySection[status].map((t) => t.id)} strategy={verticalListSortingStrategy}>
            {bySection[status].map((t) => <TaskItem key={t.id} task={t} onStatus={setStatus} />)}
          </SortableContext>
        </div>
      ))}
    </DndContext>
  </div>
}
