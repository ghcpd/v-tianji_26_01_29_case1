import { Task } from '../types'
import { mockTasks } from './mockData'
import { simulateNetworkDelay, generateId, cloneData } from './apiUtils'

let tasks = cloneData(mockTasks)

export const taskApi = {
  getTasks: async (projectId?: string): Promise<Task[]> => {
    await simulateNetworkDelay()
    if (projectId) {
      return tasks.filter((t) => t.projectId === projectId)
    }
    return cloneData(tasks)
  },

  getTask: async (id: string): Promise<Task | null> => {
    await simulateNetworkDelay()
    const task = tasks.find((t) => t.id === id)
    return task ? cloneData(task) : null
  },

  createTask: async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
    await simulateNetworkDelay()
    const newTask: Task = {
      ...taskData,
      id: `task-${generateId()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    tasks.push(newTask)
    return cloneData(newTask)
  },

  updateTask: async (id: string, updates: Partial<Task>): Promise<Task> => {
    await simulateNetworkDelay()
    const index = tasks.findIndex((t) => t.id === id)
    if (index === -1) {
      throw new Error('Task not found')
    }
    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    return cloneData(tasks[index])
  },

  deleteTask: async (id: string): Promise<void> => {
    await simulateNetworkDelay()
    const index = tasks.findIndex((t) => t.id === id)
    if (index === -1) {
      throw new Error('Task not found')
    }
    tasks.splice(index, 1)
  },

  getTasksByStatus: async (status: string): Promise<Task[]> => {
    await simulateNetworkDelay()
    return tasks.filter((t) => t.status === status)
  },

  getTasksByAssignee: async (assigneeId: string): Promise<Task[]> => {
    await simulateNetworkDelay()
    return cloneData(tasks.filter((t) => t.assigneeId === assigneeId))
  },

  searchTasks: async (query: string): Promise<Task[]> => {
    await simulateNetworkDelay()
    const lowerQuery = query.toLowerCase()
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(lowerQuery) ||
        t.description?.toLowerCase().includes(lowerQuery)
    )
  },
}
