import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTaskStore, useFilteredTasks } from '../store/taskStore'
import { useProjectStore } from '../store/projectStore'
import { useUserStore } from '../store/userStore'
import { StatCard } from '../components/StatCard'
import { TaskCard } from '../components/TaskCard'
import { ProjectCard } from '../components/ProjectCard'
import { TaskModal } from '../components/TaskModal'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Task } from '../types'
import styles from './Dashboard.module.css'

export function Dashboard() {
  const navigate = useNavigate()
  const { tasks, loading: tasksLoading, fetchTasks, updateTask, addTask } = useTaskStore()
  const { projects, loading: projectsLoading, fetchProjects } = useProjectStore()
  const { users, fetchUsers } = useUserStore()
  
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [showTaskModal, setShowTaskModal] = useState(false)

  useEffect(() => {
    fetchTasks()
    fetchProjects()
    fetchUsers()
  }, [])

  const todoCount = tasks.filter((t) => t.status === 'todo').length
  const inProgressCount = tasks.filter((t) => t.status === 'in_progress').length
  const completedCount = tasks.filter((t) => t.status === 'done').length

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5)

  const handleTaskSave = (taskData: Partial<Task>) => {
    if (taskData.id) {
      updateTask(taskData.id, taskData)
    } else {
      addTask(taskData as any)
    }
  }

  if (tasksLoading || projectsLoading) {
    return <LoadingSpinner fullScreen />
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <button className="btn btn-primary" onClick={() => setShowTaskModal(true)}>
          + New Task
        </button>
      </div>

      <div className={styles.stats}>
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon="📋"
          color="#4f46e5"
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          icon="🔄"
          color="#3b82f6"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Completed"
          value={completedCount}
          icon="✅"
          color="#22c55e"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Active Projects"
          value={projects.filter((p) => p.status === 'active').length}
          icon="📁"
          color="#8b5cf6"
        />
      </div>

      <div className={styles.mainContent}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Recent Tasks</h2>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/projects')}
            >
              View All
            </button>
          </div>
          <div className={styles.taskList}>
            {recentTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => {
                  setSelectedTask(task)
                  setShowTaskModal(true)
                }}
              />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Projects</h2>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/projects')}
            >
              View All
            </button>
          </div>
          <div className={styles.projectGrid}>
            {projects.slice(0, 3).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                taskCount={tasks.filter((t) => t.projectId === project.id).length}
                onClick={() => navigate(`/projects/${project.id}`)}
              />
            ))}
          </div>
        </section>
      </div>

      <TaskModal
        task={selectedTask}
        isOpen={showTaskModal}
        onClose={() => {
          setShowTaskModal(false)
          setSelectedTask(null)
        }}
        onSave={handleTaskSave}
      />
    </div>
  )
}
