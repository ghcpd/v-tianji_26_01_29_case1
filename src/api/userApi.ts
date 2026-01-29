import { User } from '../types'
import { mockUsers } from './mockData'
import { simulateNetworkDelay } from './apiUtils'

let users = [...mockUsers]
let currentUserId = '1'

export const userApi = {
  login: async (email: string, password: string): Promise<User> => {
    await simulateNetworkDelay()
    const user = users.find((u) => u.email === email)
    if (!user) {
      throw new Error('Invalid credentials')
    }
    currentUserId = user.id
    return user
  },

  getCurrentUser: async (): Promise<User> => {
    await simulateNetworkDelay()
    const user = users.find((u) => u.id === currentUserId)
    if (!user) {
      throw new Error('User not found')
    }
    return user
  },

  getUsers: async (): Promise<User[]> => {
    await simulateNetworkDelay()
    return [...users]
  },

  getUser: async (id: string): Promise<User | null> => {
    await simulateNetworkDelay()
    return users.find((u) => u.id === id) || null
  },

  updateProfile: async (updates: Partial<User>): Promise<User> => {
    await simulateNetworkDelay()
    const index = users.findIndex((u) => u.id === currentUserId)
    if (index === -1) {
      throw new Error('User not found')
    }
    users[index] = { ...users[index], ...updates }
    return users[index]
  },

  updateUser: async (id: string, updates: Partial<User>): Promise<User> => {
    await simulateNetworkDelay()
    const index = users.findIndex((u) => u.id === id)
    if (index === -1) {
      throw new Error('User not found')
    }
    users[index] = { ...users[index], ...updates }
    return users[index]
  },
}
