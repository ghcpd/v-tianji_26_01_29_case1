import { Comment } from '../types'
import { mockComments } from './mockData'
import { simulateNetworkDelay, generateId } from './apiUtils'

let comments = [...mockComments]

export const commentApi = {
  getComments: async (taskId: string): Promise<Comment[]> => {
    await simulateNetworkDelay()
    return comments.filter((c) => c.taskId === taskId)
  },

  addComment: async (taskId: string, userId: string, content: string): Promise<Comment> => {
    await simulateNetworkDelay()
    const newComment: Comment = {
      id: `comment-${generateId()}`,
      taskId,
      userId,
      content,
      createdAt: new Date().toISOString(),
    }
    comments.push(newComment)
    return newComment
  },

  deleteComment: async (id: string): Promise<void> => {
    await simulateNetworkDelay()
    comments = comments.filter((c) => c.id !== id)
  },

  updateComment: async (id: string, content: string): Promise<Comment> => {
    await simulateNetworkDelay()
    const index = comments.findIndex((c) => c.id === id)
    if (index === -1) {
      throw new Error('Comment not found')
    }
    comments[index] = { ...comments[index], content }
    return comments[index]
  },
}
