import { Task } from '../../types'
import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
  onClick?: () => void
  onStatusChange?: (status: string) => void
  showProject?: boolean
  draggable?: boolean
}

export function TaskCard({ task, onClick, showProject, draggable }: TaskCardProps) {
  const priorityColors: Record<string, string> = {
    low: '#22c55e',
    medium: '#f59e0b',
    high: '#ef4444',
    urgent: '#dc2626',
  }

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('taskId', task.id)
  }

  return (
    <div
      className={styles.card}
      onClick={onClick}
      draggable={draggable}
      onDragStart={handleDragStart}
    >
      <div className={styles.header}>
        <span
          className={styles.priority}
          style={{ backgroundColor: priorityColors[task.priority] }}
        />
        <h4 className={styles.title}>{task.title}</h4>
      </div>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      <div className={styles.tags}>
        {task.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className={styles.footer}>
        {task.dueDate && (
          <span className={styles.dueDate}>
            📅 {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
        {task.assigneeId && (
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${task.assigneeId}`}
            alt="Assignee"
            className={styles.assignee}
          />
        )}
      </div>
    </div>
  )
}
