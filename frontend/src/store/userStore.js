import { create } from 'zustand'
import api from '../api/client'

export const useUserStore = create((set, get) => ({
  userId: null,
  firstName: 'друг',
  projects: [],
  tasksByProject: {},
  chatMessages: [],
  analytics: null,
  notifications: { mode: 'global', interval: 3, byProject: {} },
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

  loadProjects: async () => {
    const { userId } = get()
    if (!userId) return
    set((s) => ({ loading: { ...s.loading, projects: true } }))
    try {
      const [pRes, tRes] = await Promise.all([
        api.get('/api/projects', { params: { user_id: userId } }),
        api.get('/api/tasks', { params: { user_id: userId } }),
      ])
      const projects = pRes.data || []
      const grouped = {}
      for (const t of tRes.data || []) {
        grouped[t.project_id] = [...(grouped[t.project_id] || []), t]
      }
      set({ projects, tasksByProject: grouped })
    } catch {
      set({ projects: [], tasksByProject: {} })
    } finally { set((s) => ({ loading: { ...s.loading, projects: false } })) }
  },
  loadChat: async () => {
    const { userId } = get()
    if (!userId) return
    set((s) => ({ loading: { ...s.loading, chat: true } }))
    try {
      const res = await api.get('/api/chat/history', { params: { user_id: userId } })
      set({ chatMessages: res.data || [] })
    } catch { set({ chatMessages: [] }) } finally { set((s) => ({ loading: { ...s.loading, chat: false } })) }
  },
  sendChat: async (text) => {
    const { userId } = get(); if (!userId || !text.trim()) return
    const local = { id: `u-${Date.now()}`, role: 'user', content: text, created_at: new Date().toISOString() }
    set((s) => ({ chatMessages: [...s.chatMessages, local] }))
    try {
      const res = await api.post('/api/chat/message', { user_id: userId, message: text })
      const assistant = { id: `a-${Date.now()}`, role: 'assistant', content: res.data?.reply || 'нет данных', created_at: new Date().toISOString() }
      set((s) => ({ chatMessages: [...s.chatMessages, assistant] }))
      if ((assistant.content || '').toLowerCase().includes('создал') || text.toLowerCase().includes('создай задачу')) get().showToast('Задача создана')
    } catch { get().showToast('нет данных') }
  },
  loadAnalytics: async () => {
    const { userId } = get(); if (!userId) return
    set((s) => ({ loading: { ...s.loading, analytics: true } }))
    try {
      const res = await api.get('/api/analytics', { params: { user_id: userId } })
      set({ analytics: res.data })
    } catch { set({ analytics: null }) } finally { set((s) => ({ loading: { ...s.loading, analytics: false } })) }
  },
  saveNotifications: async () => {
    const { userId, notifications } = get(); if (!userId) return
    try {
      await api.post('/api/settings/notifications', { user_id: userId, mode: notifications.mode, interval: notifications.interval, by_project: notifications.byProject })
      get().showToast('Сохранено')
    } catch { get().showToast('нет данных') }
  },
  setNotification: (patch) => set((s) => ({ notifications: { ...s.notifications, ...patch } })),
}))
