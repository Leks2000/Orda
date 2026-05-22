import { create } from 'zustand'
import api from '../api/client'

const isTaskCreationRequest = (text = '') => {
  const input = text.toLowerCase()
  return input.includes('задач') || input.includes('добав') || input.includes('сделай') || input.includes('todo')
}

export const useUserStore = create((set, get) => ({
  userId: null,
  firstName: 'друг',
  projects: [],
  tasksByProject: {},
  chatMessages: [],
  analytics: null,
  notifications: { mode: 'global', interval: 3, byProject: {} },
  reminderSettings: { mode: 'global', globalHours: 3, perTaskMinutes: 90 },
  loading: { projects: false, chat: false, analytics: false },
  toast: null,

  initTelegramUser: () => {
    const tg = window?.Telegram?.WebApp
    tg?.ready?.()
    tg?.expand?.()
    const u = tg?.initDataUnsafe?.user
    if (!u?.id) return
    set({ userId: String(u.id), firstName: u.first_name || 'друг' })
  },

  showToast: (text) => {
    set({ toast: text })
    setTimeout(() => set({ toast: null }), 2200)
  },

  pushMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message],
  })),

  addProjectLocal: (name) => set((state) => {
    const title = (name || '').trim()
    if (!title) return state
    const id = `p-${Date.now()}`
    return {
      projects: [{ id, name: title }, ...state.projects],
      tasksByProject: { ...state.tasksByProject, [id]: [] },
    }
  }),

  renameProjectLocal: (projectId, name) => set((state) => ({
    projects: state.projects.map((p) => (p.id === projectId ? { ...p, name: name.trim() || p.name } : p)),
  })),

  deleteProjectLocal: (projectId) => set((state) => {
    const nextTasks = { ...state.tasksByProject }
    delete nextTasks[projectId]
    return {
      projects: state.projects.filter((p) => p.id !== projectId),
      tasksByProject: nextTasks,
    }
  }),

  askMentor: async (message) => {
    const { userId } = get()
    if (!userId) throw new Error('missing user id')
    const resp = await api.post('/api/chat/message', { user_id: userId, message })
    return resp?.data?.reply || ''
  },

  toggleTaskDone: (projectId, taskId) => set((state) => ({
    tasksByProject: {
      ...state.tasksByProject,
      [projectId]: (state.tasksByProject[projectId] || []).map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'done' ? 'in_progress' : 'done' }
          : task
      ),
    },
  })),

  setTaskStatus: (projectId, taskId, status) => set((state) => ({
    tasksByProject: {
      ...state.tasksByProject,
      [projectId]: (state.tasksByProject[projectId] || []).map((task) =>
        task.id === taskId ? { ...task, status } : task
      ),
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
    return { tasksByProject: { ...state.tasksByProject, [projectId]: list } }
  }),

  addTaskFromChat: (projectId, text) => set((state) => {
    if (!isTaskCreationRequest(text)) return state
    const title = text.replace(/(добавь|добавить|задачу|задача|сделай|создай)/gi, '').trim() || 'Новая задача из чата'
    const task = { id: `t-${Date.now()}`, title, status: 'now', priority: 'medium', type: 'из чата' }
    return {
      tasksByProject: {
        ...state.tasksByProject,
        [projectId]: [task, ...(state.tasksByProject[projectId] || [])],
      },
    }
  }),

  updateReminderSettings: (patch) => set((state) => ({
    reminderSettings: { ...state.reminderSettings, ...patch },
  })),
}))
