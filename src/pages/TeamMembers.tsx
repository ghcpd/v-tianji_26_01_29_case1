import { useEffect, useState } from 'react'
import { useUserStore } from '../store/userStore'
import { UserAvatar } from '../components/UserAvatar'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { User } from '../types'
import styles from './TeamMembers.module.css'

export function TeamMembers() {
  const { users, loading, fetchUsers } = useUserStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  if (loading) {
    return <LoadingSpinner fullScreen />
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Team Members</h1>
        <button className="btn btn-primary">+ Invite Member</button>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search members..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className={styles.roleSelect}
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="member">Member</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>

      <div className={styles.grid}>
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className={styles.card}
            onClick={() => setSelectedUser(user)}
          >
            <UserAvatar user={user} size="large" />
            <div className={styles.info}>
              <h3>{user.name}</h3>
              <p className={styles.email}>{user.email}</p>
              <div className={styles.meta}>
                <span className={`badge badge-${user.role === 'admin' ? 'info' : 'success'}`}>
                  {user.role}
                </span>
                {user.department && (
                  <span className={styles.department}>{user.department}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className={styles.modalOverlay} onClick={() => setSelectedUser(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <UserAvatar user={selectedUser} size="large" />
              <button onClick={() => setSelectedUser(null)}>✕</button>
            </div>
            <div className={styles.modalBody}>
              <h2>{selectedUser.name}</h2>
              <p>{selectedUser.email}</p>
              <div className={styles.detailRow}>
                <span>Role:</span>
                <span className={`badge badge-info`}>{selectedUser.role}</span>
              </div>
              <div className={styles.detailRow}>
                <span>Department:</span>
                <span>{selectedUser.department || 'Not assigned'}</span>
              </div>
              <div className={styles.detailRow}>
                <span>Joined:</span>
                <span>{new Date(selectedUser.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
