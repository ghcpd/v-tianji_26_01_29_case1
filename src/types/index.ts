export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'member' | 'viewer'
  department?: string
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: Priority
  assigneeId?: string
  projectId: string
  dueDate?: string
  tags: string[]
  createdAt: string
  updatedAt: string
  completedAt?: string
}

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'
export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export interface Project {
  id: string
  name: string
  description?: string
  status: ProjectStatus
  ownerId: string
  memberIds: string[]
  color: string
  createdAt: string
  updatedAt: string
}

export type ProjectStatus = 'active' | 'archived' | 'completed'

export interface Comment {
  id: string
  taskId: string
  userId: string
  content: string
  createdAt: string
}

export interface Activity {
  id: string
  type: string
  userId: string
  targetId: string
  targetType: 'task' | 'project' | 'comment'
  metadata?: Record<string, any>
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  read: boolean
  link?: string
  createdAt: string
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system'
  language: string
  notifications: {
    email: boolean
    push: boolean
    desktop: boolean
  }
  timezone: string
}

export interface ApiResponse<T> {
  data: T
  status: number
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
