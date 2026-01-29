import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProjectStore } from '../store/projectStore'
import { useTaskStore } from '../store/taskStore'
import { useUserStore } from '../store/userStore'
import { KanbanBoard } from '../components/KanbanBoard'
import { TaskModal } from '../components/TaskModal'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Task, TaskStatus } from '../types'
import styles from './ProjectDetail.module.css'

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentProject, fetchProject, loading: projectLoading } = useProjectStore()
  const { tasks, fetchTasks, updateTask, addTask, deleteTask, moveTask } = useTaskStore()
  const { users, fetchUsers } = useUserStore()

  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board')

  useEffect(() => {
    if (id) {
      fetchProject(id)
      fetchTasks(id)
      fetchUsers()
    }
  }, [id])

  const projectTasks = tasks.filter((t) => t.projectId === id)

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setShowTaskModal(true)
  }

  const handleMoveTask = (taskId: string, newStatus: TaskStatus) => {
    moveTask(taskId, newStatus)
  }

  const handleTaskSave = (taskData: Partial<Task>) => {
    if (taskData.id) {
      updateTask(taskData.id, taskData)
    } else {
      addTask({ ...taskData, projectId: id } as any)
    }
  }

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId)
  }

  if (projectLoading || !currentProject) {
    return <LoadingSpinner fullScreen />
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/projects')}>
          ← Back
        </button>
        <div className={styles.titleRow}>
          <div
            className={styles.projectColor}
            style={{ backgroundColor: currentProject.color }}
          />
          <h1>{currentProject.name}</h1>
        </div>
        <p className={styles.description}>{currentProject.description}</p>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${viewMode === 'board' ? styles.active : ''}`}
            onClick={() => setViewMode('board')}
          >
            Board
          </button>
          <button
            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setSelectedTask(null)
            setShowTaskModal(true)
          }}
        >
          + Add Task
        </button>
      </div>

      <div className={styles.members}>
        <span className={styles.membersLabel}>Team:</span>
        <div className={styles.avatarGroup}>
          {currentProject.memberIds.map((memberId) => {
            const user = users.find((u) => u.id === memberId)
            return user ? (
              <img
                key={user.id}
                src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`}
                alt={user.name}
                title={user.name}
                className={styles.memberAvatar}
              />
            ) : null
          })}
        </div>
      </div>

      {viewMode === 'board' ? (
        <KanbanBoard
          tasks={projectTasks}
          onTaskClick={handleTaskClick}
          onMoveTask={handleMoveTask}
        />
      ) : (
        <div className={styles.listView}>
          {projectTasks.map((task) => (
            <div
              key={task.id}
              className={styles.listItem}
              onClick={() => handleTaskClick(task)}
            >
              <span className={styles.listStatus} data-status={task.status} />
              <span className={styles.listTitle}>{task.title}</span>
              <span className={`badge badge-${task.priority === 'urgent' ? 'error' : task.priority === 'high' ? 'warning' : 'info'}`}>
                {task.priority}
              </span>
            </div>
          ))}
        </div>
      )}

      <TaskModal
        task={selectedTask}
        isOpen={showTaskModal}
        onClose={() => {
          setShowTaskModal(false)
          setSelectedTask(null)
        }}
        onSave={handleTaskSave}
        onDelete={handleDeleteTask}
        projectId={id}
      />
    </div>
  )
}
