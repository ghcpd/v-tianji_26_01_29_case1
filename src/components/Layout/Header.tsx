import { useState } from 'react'
import { useNotificationStore } from '../../store/notificationStore'
import styles from './Header.module.css'

export function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const { notifications, unreadCount, markAllAsRead } = useNotificationStore()
  const [showNotifications, setShowNotifications] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Search:', searchQuery)
  }

  return (
    <header className={styles.header}>
      <form className={styles.searchForm} onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search tasks, projects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
      </form>

      <div className={styles.actions}>
        <button
          className={styles.notificationBtn}
          onClick={() => setShowNotifications(!showNotifications)}
        >
          🔔
          {unreadCount > 0 && (
            <span className={styles.badge}>{unreadCount}</span>
          )}
        </button>

        {showNotifications && (
          <div className={styles.notificationPanel}>
            <div className={styles.notificationHeader}>
              <h3>Notifications</h3>
              <button onClick={markAllAsRead}>Mark all read</button>
            </div>
            <div className={styles.notificationList}>
              {notifications.length === 0 ? (
                <p className={styles.empty}>No notifications</p>
              ) : (
                notifications.slice(0, 5).map((n) => (
                  <div
                    key={n.id}
                    className={`${styles.notificationItem} ${!n.read ? styles.unread : ''}`}
                  >
                    <strong>{n.title}</strong>
                    <p>{n.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
