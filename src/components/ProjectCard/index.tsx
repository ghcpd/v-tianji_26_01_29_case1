import { Project } from '../../types'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  onClick?: () => void
  taskCount?: number
  memberCount?: number
}

export function ProjectCard({ project, onClick, taskCount, memberCount }: ProjectCardProps) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.header}>
        <div
          className={styles.color}
          style={{ backgroundColor: project.color }}
        />
        <div className={styles.info}>
          <h3 className={styles.name}>{project.name}</h3>
          <span className={`badge badge-${project.status === 'active' ? 'success' : 'info'}`}>
            {project.status}
          </span>
        </div>
      </div>

      {project.description && (
        <p className={styles.description}>{project.description}</p>
      )}

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{taskCount ?? '-'}</span>
          <span className={styles.statLabel}>Tasks</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{memberCount ?? project.memberIds.length}</span>
          <span className={styles.statLabel}>Members</span>
        </div>
      </div>
    </div>
  )
}
