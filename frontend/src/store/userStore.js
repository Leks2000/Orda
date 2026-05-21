import { create } from 'zustand'

export const useUserStore = create((set) => ({
  userId: localStorage.getItem('user_id') || '',
  setUserId: (userId) => {
    localStorage.setItem('user_id', userId)
    set({ userId })
  },
}))
