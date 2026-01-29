import { Activity } from '../types'
import { mockActivities } from './mockData'
import { simulateNetworkDelay } from './apiUtils'

export const activityApi = {
  getActivities: async (limit?: number): Promise<Activity[]> => {
    await simulateNetworkDelay()
    const sorted = [...mockActivities].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    return limit ? sorted.slice(0, limit) : sorted
  },

  getActivitiesByUser: async (userId: string): Promise<Activity[]> => {
    await simulateNetworkDelay()
    return mockActivities.filter((a) => a.userId === userId)
  },

  getActivitiesByTarget: async (targetId: string): Promise<Activity[]> => {
    await simulateNetworkDelay()
    return mockActivities.filter((a) => a.targetId === targetId)
  },
}
