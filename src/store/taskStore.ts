import { create } from 'zustand'
import { Task, TaskStatus, Priority } from '../types'
import { taskApi } from '../api/taskApi'

interface TaskState {
  tasks: Task[]
  loading: boolean
  error: string | null
  selectedTaskId: string | null
  filters: {
    status: TaskStatus | null
    priority: Priority | null
    assigneeId: string | null
    projectId: string | null
  }
}

interface TaskActions {
  fetchTasks: (projectId?: string) => Promise<void>
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  setSelectedTask: (id: string | null) => void
  setFilter: (key: keyof TaskState['filters'], value: any) => void
  clearFilters: () => void
  moveTask: (taskId: string, newStatus: TaskStatus) => void
}

export const useTaskStore = create<TaskState & TaskActions>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  selectedTaskId: null,
  filters: {
    status: null,
    priority: null,
    assigneeId: null,
    projectId: null,
  },

  fetchTasks: async (projectId?: string) => {
    set({ loading: true, error: null })
    try {
      const tasks = await taskApi.getTasks(projectId)
      set({ tasks, loading: false })
    } catch (error) {
      set({ error: 'Failed to fetch tasks', loading: false })
    }
  },

  addTask: async (taskData) => {
    set({ loading: true })
    try {
      const newTask = await taskApi.createTask(taskData)
      set((state) => ({
        tasks: [...state.tasks, newTask],
        loading: false,
      }))
    } catch (error) {
      set({ error: 'Failed to create task', loading: false })
    }
  },

  updateTask: async (id, updates) => {
    const previousTasks = get().tasks
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    }))

    try {
      await taskApi.updateTask(id, updates)
    } catch (error) {
      set({ tasks: previousTasks, error: 'Failed to update task' })
    }
  },

  deleteTask: async (id) => {
    const previousTasks = get().tasks
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }))

    try {
      await taskApi.deleteTask(id)
    } catch (error) {
      set({ tasks: previousTasks, error: 'Failed to delete task' })
    }
  },

  setSelectedTask: (id) => set({ selectedTaskId: id }),

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),

  clearFilters: () =>
    set({
      filters: {
        status: null,
        priority: null,
        assigneeId: null,
        projectId: null,
      },
    }),

  moveTask: (taskId, newStatus) => {
    const task = get().tasks.find((t) => t.id === taskId)
    if (task) {
      get().updateTask(taskId, { status: newStatus })
    }
  },
}))

export const useFilteredTasks = () => {
  const tasks = useTaskStore((state) => state.tasks)
  const filters = useTaskStore((state) => state.filters)

  return tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false
    if (filters.priority && task.priority !== filters.priority) return false
    if (filters.assigneeId && task.assigneeId !== filters.assigneeId) return false
    if (filters.projectId && task.projectId !== filters.projectId) return false
    return true
  })
}
