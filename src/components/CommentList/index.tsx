import { Comment } from '../../types'
import { useUserStore } from '../../store/userStore'
import { formatRelativeTime } from '../../utils/dateUtils'
import styles from './CommentList.module.css'

interface CommentListProps {
  comments: Comment[]
  onDeleteComment?: (id: string) => void
}

export function CommentList({ comments, onDeleteComment }: CommentListProps) {
  const { users, currentUser } = useUserStore()

  const getUser = (userId: string) => {
    return users.find((u) => u.id === userId)
  }

  return (
    <div className={styles.list}>
      {comments.map((comment) => {
        const user = getUser(comment.userId)
        const isOwn = currentUser?.id === comment.userId

        return (
          <div key={comment.id} className={styles.comment}>
            <img
              src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.userId}`}
              alt="Avatar"
              className={styles.avatar}
            />
            <div className={styles.content}>
              <div className={styles.header}>
                <span className={styles.name}>{user?.name || 'Unknown'}</span>
                <span className={styles.time}>{formatRelativeTime(comment.createdAt)}</span>
              </div>
              <p className={styles.text}>{comment.content}</p>
              {isOwn && onDeleteComment && (
                <button
                  className={styles.deleteBtn}
                  onClick={() => onDeleteComment(comment.id)}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
