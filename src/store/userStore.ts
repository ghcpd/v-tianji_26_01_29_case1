import { create } from 'zustand'
import { User } from '../types'
import { userApi } from '../api/userApi'

interface UserState {
  currentUser: User | null
  users: User[]
  loading: boolean
  error: string | null
  isAuthenticated: boolean
}

interface UserActions {
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  fetchUsers: () => Promise<void>
  fetchCurrentUser: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
}

export const useUserStore = create<UserState & UserActions>((set) => ({
  currentUser: null,
  users: [],
  loading: false,
  error: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    set({ loading: true, error: null })
    try {
      const user = await userApi.login(email, password)
      set({ currentUser: user, isAuthenticated: true, loading: false })
      localStorage.setItem('authToken', 'mock-token')
      return true
    } catch (error) {
      set({ error: 'Invalid credentials', loading: false })
      return false
    }
  },

  logout: () => {
    localStorage.removeItem('authToken')
    set({ currentUser: null, isAuthenticated: false })
  },

  fetchUsers: async () => {
    set({ loading: true })
    try {
      const users = await userApi.getUsers()
      set({ users, loading: false })
    } catch (error) {
      set({ error: 'Failed to fetch users', loading: false })
    }
  },

  fetchCurrentUser: async () => {
    const token = localStorage.getItem('authToken')
    if (!token) return

    set({ loading: true })
    try {
      const user = await userApi.getCurrentUser()
      set({ currentUser: user, isAuthenticated: true, loading: false })
    } catch (error) {
      localStorage.removeItem('authToken')
      set({ currentUser: null, isAuthenticated: false, loading: false })
    }
  },

  updateProfile: async (updates) => {
    set({ loading: true })
    try {
      const updated = await userApi.updateProfile(updates)
      set({ currentUser: updated, loading: false })
    } catch (error) {
      set({ error: 'Failed to update profile', loading: false })
    }
  },
}))
