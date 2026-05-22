import { create } from 'zustand'

const initialProjects = [
  { id: 'p1', name: 'У.П.Р.А.В.А.', total: 5, done: 1 },
  { id: 'p2', name: 'Лося', total: 3, done: 0 },
  { id: 'p3', name: 'Vincere', total: 4, done: 2 },
  { id: 'p4', name: 'Keira', total: 2, done: 0 },
]

const initialTasksByProject = {
  p1: [
    { id: 't1', title: 'Объект №17 — финальный монтаж', status: 'now', priority: 'high', type: 'контент', completed: false },
    { id: 't2', title: 'SEO описание для Shorts', status: 'now', priority: 'medium', type: 'контент', completed: false },
    { id: 't3', title: 'Скрипт для Object //-8', status: 'in_progress', priority: 'medium', type: 'контент', completed: false },
    { id: 't4', title: 'Превью A/B тест', status: 'done', priority: 'medium', type: 'контент', completed: true },
  ],
  p2: [
    { id: 't5', title: 'Финализировать лендинг', status: 'in_progress', priority: 'medium', type: 'дизайн', completed: false },
  ],
}

const storedPrefs = JSON.parse(localStorage.getItem('orda_settings') || 'null')

export const useUserStore = create((set) => ({
  user: { firstName: 'Кирилл' },
  projects: initialProjects,
  tasksByProject: initialTasksByProject,
  settings: storedPrefs || {
    dailyReminder: true,
    reminderTime: '08:00',
    sessionSummary: true,
  },
  chatMessages: [
    { id: 'm1', role: 'assistant', content: 'Привет. У тебя 12 открытых задач и 4 проекта. После брифа осталось 2 задачи.' },
    { id: 'm2', role: 'user', content: 'что делать прямо сейчас?' },
    { id: 'm3', role: 'assistant', content: 'Финальный монтаж: дедлайн сегодня. Начни с блока в 40 минут.' },
    { id: 'm4', role: 'user', content: 'разбей на шаги' },
  ],
  addProject: (name) => set((state) => {
    const nextProject = { id: `p${Date.now()}`, name, total: 0, done: 0 }
    return {
      projects: [nextProject, ...state.projects],
      tasksByProject: { ...state.tasksByProject, [nextProject.id]: [] },
    }
  }),
  toggleTaskDone: (projectId, taskId) => set((state) => ({
    tasksByProject: {
      ...state.tasksByProject,
      [projectId]: (state.tasksByProject[projectId] || []).map((task) => (
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )),
    },
  })),
  pushMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message],
  })),
  updateSettings: (patch) => set((state) => {
    const next = { ...state.settings, ...patch }
    localStorage.setItem('orda_settings', JSON.stringify(next))
    return { settings: next }
  }),
}))
