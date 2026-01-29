import { User } from '../../types'
import styles from './UserAvatar.module.css'

interface UserAvatarProps {
  user: User
  size?: 'small' | 'medium' | 'large'
  showName?: boolean
  showRole?: boolean
}

export function UserAvatar({ user, size = 'medium', showName, showRole }: UserAvatarProps) {
  const sizeMap = {
    small: 24,
    medium: 40,
    large: 64,
  }

  return (
    <div className={styles.container}>
      <img
        src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`}
        alt={user.name}
        className={styles.avatar}
        style={{ width: sizeMap[size], height: sizeMap[size] }}
      />
      {(showName || showRole) && (
        <div className={styles.info}>
          {showName && <span className={styles.name}>{user.name}</span>}
          {showRole && <span className={styles.role}>{user.role}</span>}
        </div>
      )}
    </div>
  )
}
