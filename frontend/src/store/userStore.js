import { create } from 'zustand'

const mockProjects = [
  { id: 'p1', name: 'У.П.Р.А.В.А.', total: 5, done: 1 },
  { id: 'p2', name: 'Лося', total: 3, done: 0 },
  { id: 'p3', name: 'Vincere', total: 4, done: 2 },
  { id: 'p4', name: 'Keira', total: 2, done: 0 },
]

const mockTasks = {
  p1: [
    { id: 't1', title: 'Объект №17 — финальный монтаж', status: 'now', priority: 'high', type: 'контент' },
    { id: 't2', title: 'SEO описание для Shorts', status: 'now', priority: 'medium', type: 'контент' },
    { id: 't3', title: 'Скрипт для Object //-8', status: 'in_progress', priority: 'medium', type: 'контент' },
    { id: 't4', title: 'Правки копирайта', status: 'later', priority: 'low', type: 'бизнес' },
    { id: 't5', title: 'Превью A/B тест', status: 'done', priority: 'medium', type: 'контент' },
  ],
}

export const useUserStore = create((set) => ({
  user: { firstName: 'Кирилл' },
  projects: mockProjects,
  tasksByProject: mockTasks,
  addProject: (name) => set((state) => ({
    projects: [{ id: `p${Date.now()}`, name, total: 0, done: 0 }, ...state.projects],
  })),
  setTasks: (projectId, tasks) => set((state) => ({ tasksByProject: { ...state.tasksByProject, [projectId]: tasks } })),
}))
