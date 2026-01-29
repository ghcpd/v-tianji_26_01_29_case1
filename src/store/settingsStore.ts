import { create } from 'zustand'
import { AppSettings } from '../types'

interface SettingsState {
  settings: AppSettings
  isSidebarCollapsed: boolean
  activeModal: string | null
}

interface SettingsActions {
  updateSettings: (updates: Partial<AppSettings>) => void
  toggleSidebar: () => void
  openModal: (modalId: string) => void
  closeModal: () => void
  loadSettings: () => void
  saveSettings: () => void
}

const defaultSettings: AppSettings = {
  theme: 'system',
  language: 'en',
  notifications: {
    email: true,
    push: true,
    desktop: false,
  },
  timezone: 'UTC',
}

export const useSettingsStore = create<SettingsState & SettingsActions>((set, get) => ({
  settings: defaultSettings,
  isSidebarCollapsed: false,
  activeModal: null,

  updateSettings: (updates) => {
    set((state) => ({
      settings: { ...state.settings, ...updates },
    }))
  },

  toggleSidebar: () => {
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed }))
  },

  openModal: (modalId) => set({ activeModal: modalId }),

  closeModal: () => set({ activeModal: null }),

  loadSettings: () => {
    try {
      const saved = localStorage.getItem('appSettings')
      if (saved) {
        set({ settings: JSON.parse(saved) })
      }
    } catch (e) {
      console.error('Failed to load settings')
    }
  },

  saveSettings: () => {
    try {
      localStorage.setItem('appSettings', JSON.stringify(get().settings))
    } catch (e) {
      console.error('Failed to save settings')
    }
  },
}))
