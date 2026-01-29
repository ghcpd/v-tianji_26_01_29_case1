import { Project } from '../types'
import { mockProjects } from './mockData'
import { simulateNetworkDelay, generateId } from './apiUtils'

let projects = [...mockProjects]

export const projectApi = {
  getProjects: async (): Promise<Project[]> => {
    await simulateNetworkDelay()
    return [...projects]
  },

  getProject: async (id: string): Promise<Project | null> => {
    await simulateNetworkDelay()
    return projects.find((p) => p.id === id) || null
  },

  createProject: async (
    projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<Project> => {
    await simulateNetworkDelay()
    const newProject: Project = {
      ...projectData,
      id: `proj-${generateId()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    projects.push(newProject)
    return newProject
  },

  updateProject: async (id: string, updates: Partial<Project>): Promise<Project> => {
    await simulateNetworkDelay()
    const index = projects.findIndex((p) => p.id === id)
    if (index === -1) {
      throw new Error('Project not found')
    }
    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    return projects[index]
  },

  deleteProject: async (id: string): Promise<void> => {
    await simulateNetworkDelay()
    projects = projects.filter((p) => p.id !== id)
  },

  addMember: async (projectId: string, userId: string): Promise<Project> => {
    await simulateNetworkDelay()
    const project = projects.find((p) => p.id === projectId)
    if (!project) {
      throw new Error('Project not found')
    }
    if (!project.memberIds.includes(userId)) {
      project.memberIds.push(userId)
    }
    return project
  },

  removeMember: async (projectId: string, userId: string): Promise<Project> => {
    await simulateNetworkDelay()
    const project = projects.find((p) => p.id === projectId)
    if (!project) {
      throw new Error('Project not found')
    }
    project.memberIds = project.memberIds.filter((id) => id !== userId)
    return project
  },
}
