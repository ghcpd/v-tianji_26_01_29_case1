import { Activity } from '../../types'
import { useUserStore } from '../../store/userStore'
import { formatRelativeTime } from '../../utils/dateUtils'
import styles from './ActivityFeed.module.css'

interface ActivityFeedProps {
  activities: Activity[]
}

const activityIcons: Record<string, string> = {
  task_created: '📝',
  task_completed: '✅',
  task_status_changed: '🔄',
  comment_added: '💬',
  project_created: '📁',
  member_added: '👤',
}

const activityMessages: Record<string, string> = {
  task_created: 'created a task',
  task_completed: 'completed a task',
  task_status_changed: 'changed task status',
  comment_added: 'added a comment',
  project_created: 'created a project',
  member_added: 'added a team member',
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  const { users } = useUserStore()

  const getUser = (userId: string) => {
    return users.find((u) => u.id === userId)
  }

  return (
    <div className={styles.feed}>
      {activities.map((activity) => {
        const user = getUser(activity.userId)

        return (
          <div key={activity.id} className={styles.item}>
            <div className={styles.icon}>
              {activityIcons[activity.type] || '📌'}
            </div>
            <div className={styles.content}>
              <p>
                <strong>{user?.name || 'Someone'}</strong>{' '}
                {activityMessages[activity.type] || activity.type}
              </p>
              <span className={styles.time}>
                {formatRelativeTime(activity.createdAt)}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
