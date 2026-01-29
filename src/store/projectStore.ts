import { create } from 'zustand'
import { Project } from '../types'
import { projectApi } from '../api/projectApi'

interface ProjectState {
  projects: Project[]
  currentProject: Project | null
  loading: boolean
  error: string | null
}

interface ProjectActions {
  fetchProjects: () => Promise<void>
  fetchProject: (id: string) => Promise<void>
  createProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>
  deleteProject: (id: string) => Promise<void>
  setCurrentProject: (project: Project | null) => void
}

export const useProjectStore = create<ProjectState & ProjectActions>((set, get) => ({
  projects: [],
  currentProject: null,
  loading: false,
  error: null,

  fetchProjects: async () => {
    set({ loading: true, error: null })
    try {
      const projects = await projectApi.getProjects()
      set({ projects, loading: false })
    } catch (error) {
      set({ error: 'Failed to fetch projects', loading: false })
    }
  },

  fetchProject: async (id: string) => {
    set({ loading: true, error: null })
    try {
      const project = await projectApi.getProject(id)
      set({ currentProject: project, loading: false })
    } catch (error) {
      set({ error: 'Failed to fetch project', loading: false })
    }
  },

  createProject: async (projectData) => {
    set({ loading: true })
    try {
      const newProject = await projectApi.createProject(projectData)
      set((state) => ({
        projects: [...state.projects, newProject],
        loading: false,
      }))
    } catch (error) {
      set({ error: 'Failed to create project', loading: false })
    }
  },

  updateProject: async (id, updates) => {
    try {
      await projectApi.updateProject(id, updates)
      set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        currentProject:
          state.currentProject?.id === id
            ? { ...state.currentProject, ...updates }
            : state.currentProject,
      }))
    } catch (error) {
      set({ error: 'Failed to update project' })
    }
  },

  deleteProject: async (id) => {
    try {
      await projectApi.deleteProject(id)
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        currentProject: state.currentProject?.id === id ? null : state.currentProject,
      }))
    } catch (error) {
      set({ error: 'Failed to delete project' })
    }
  },

  setCurrentProject: (project) => set({ currentProject: project }),
}))
