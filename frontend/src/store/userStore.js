import { create } from 'zustand'

const projects = [
  { id: 'p1', name: 'У.П.Р.А.В.А.', total: 5, done: 1 },
  { id: 'p2', name: 'Лося', total: 3, done: 0 },
  { id: 'p3', name: 'Vincere', total: 4, done: 2 },
  { id: 'p4', name: 'Keira', total: 2, done: 0 },
]

const tasksByProject = {
  p1: [
    { id: 't1', title: 'Объект №17 — финальный монтаж', status: 'now', priority: 'high', type: 'контент' },
    { id: 't2', title: 'SEO описание для Shorts', status: 'now', priority: 'medium', type: 'контент' },
    { id: 't3', title: 'Скрипт для Object //-8', status: 'in_progress', priority: 'medium', type: 'контент' },
    { id: 't4', title: 'Превью A/B тест', status: 'done', priority: 'medium', type: 'контент' },
  ],
  p2: [
    { id: 't5', title: 'Финализировать лендинг', status: 'in_progress', priority: 'medium', type: 'дизайн' },
  ],
}

const defaultReminders = {
  mode: 'global',
  globalHours: 3,
  perTaskMinutes: 90,
}

const isTaskCreationRequest = (text = '') => {
  const input = text.toLowerCase()
  return input.includes('задач') || input.includes('добав') || input.includes('сделай') || input.includes('todo')
}

export const useUserStore = create((set) => ({
  user: { firstName: 'Кирилл' },
  projects,
  tasksByProject,
  reminderSettings: defaultReminders,
  chatMessages: [
    { id: 'm1', role: 'assistant', content: 'Привет. У тебя 12 открытых задач и 4 проекта. После брифа осталось 2 задачи.' },
    { id: 'm2', role: 'user', content: 'что делать прямо сейчас?' },
    { id: 'm3', role: 'assistant', content: 'Финальный монтаж: дедлайн сегодня. Начни с блока в 40 минут.' },
    { id: 'm4', role: 'user', content: 'разбей на шаги' },
  ],
  toggleTaskDone: (projectId, taskId) => set((state) => ({
    tasksByProject: {
      ...state.tasksByProject,
      [projectId]: (state.tasksByProject[projectId] || []).map((task) => (
        task.id === taskId
          ? { ...task, status: task.status === 'done' ? 'in_progress' : 'done' }
          : task
      )),
    },
  })),
  setTaskStatus: (projectId, taskId, status) => set((state) => ({
    tasksByProject: {
      ...state.tasksByProject,
      [projectId]: (state.tasksByProject[projectId] || []).map((task) => (task.id === taskId ? { ...task, status } : task)),
    },
  })),
  moveTask: (projectId, taskId, direction) => set((state) => {
    const list = [...(state.tasksByProject[projectId] || [])]
    const index = list.findIndex((task) => task.id === taskId)
    if (index < 0) return state
    const nextIndex = direction === 'up' ? index - 1 : index + 1
    if (nextIndex < 0 || nextIndex >= list.length) return state
    const [task] = list.splice(index, 1)
    list.splice(nextIndex, 0, task)
    return {
      tasksByProject: {
        ...state.tasksByProject,
        [projectId]: list,
      },
    }
  }),
  addTaskFromChat: (projectId, text) => set((state) => {
    if (!isTaskCreationRequest(text)) return state
    const title = text.replace(/(добавь|добавить|задачу|задача|сделай|создай)/gi, '').trim() || 'Новая задача из чата'
    const task = {
      id: `t-${Date.now()}`,
      title,
      status: 'now',
      priority: 'medium',
      type: 'из чата',
    }
    return {
      tasksByProject: {
        ...state.tasksByProject,
        [projectId]: [task, ...(state.tasksByProject[projectId] || [])],
      },
      chatMessages: [
        ...state.chatMessages,
        { id: `a-${Date.now()}`, role: 'assistant', content: `Создал задачу: «${title}». Закинуть ещё?` },
      ],
    }
  }),
  updateReminderSettings: (patch) => set((state) => ({
    reminderSettings: { ...state.reminderSettings, ...patch },
  })),
  pushMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message],
  })),
}))
