import { Task, TaskStatus } from '../../types'
import { TaskCard } from '../TaskCard'
import styles from './KanbanBoard.module.css'

interface KanbanBoardProps {
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onMoveTask: (taskId: string, newStatus: TaskStatus) => void
}

const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', title: 'To Do', color: '#64748b' },
  { id: 'in_progress', title: 'In Progress', color: '#3b82f6' },
  { id: 'review', title: 'Review', color: '#f59e0b' },
  { id: 'done', title: 'Done', color: '#22c55e' },
]

export function KanbanBoard({ tasks, onTaskClick, onMoveTask }: KanbanBoardProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('taskId')
    if (taskId) {
      onMoveTask(taskId, status)
    }
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status)
  }

  return (
    <div className={styles.board}>
      {columns.map((column) => (
        <div
          key={column.id}
          className={styles.column}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <div className={styles.columnHeader}>
            <span
              className={styles.columnIndicator}
              style={{ backgroundColor: column.color }}
            />
            <h3 className={styles.columnTitle}>{column.title}</h3>
            <span className={styles.count}>{getTasksByStatus(column.id).length}</span>
          </div>

          <div className={styles.taskList}>
            {getTasksByStatus(column.id).map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onTaskClick(task)}
                draggable
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
