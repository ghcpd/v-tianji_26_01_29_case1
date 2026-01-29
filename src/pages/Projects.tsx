import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProjectStore } from '../store/projectStore'
import { useTaskStore } from '../store/taskStore'
import { ProjectCard } from '../components/ProjectCard'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { EmptyState } from '../components/EmptyState'
import { Project } from '../types'
import styles from './Projects.module.css'

export function Projects() {
  const navigate = useNavigate()
  const { projects, loading, fetchProjects, createProject } = useProjectStore()
  const { tasks, fetchTasks } = useTaskStore()
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'archived'>('all')
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    color: '#4f46e5',
  })

  useEffect(() => {
    fetchProjects()
    fetchTasks()
  }, [])

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true
    return p.status === filter
  })

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault()
    createProject({
      ...newProject,
      status: 'active',
      ownerId: '1',
      memberIds: ['1'],
    })
    setShowModal(false)
    setNewProject({ name: '', description: '', color: '#4f46e5' })
  }

  const getTaskCount = (projectId: string) => {
    return tasks.filter((t) => t.projectId === projectId).length
  }

  if (loading) {
    return <LoadingSpinner fullScreen />
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Projects</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + New Project
        </button>
      </div>

      <div className={styles.filters}>
        {(['all', 'active', 'completed', 'archived'] as const).map((f) => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <EmptyState
          icon="📁"
          title="No projects found"
          description="Create your first project to get started"
          action={{ label: 'Create Project', onClick: () => setShowModal(true) }}
        />
      ) : (
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              taskCount={getTaskCount(project.id)}
              onClick={() => navigate(`/projects/${project.id}`)}
            />
          ))}
        </div>
      )}

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>Create Project</h2>
            <form onSubmit={handleCreateProject}>
              <div className={styles.field}>
                <label>Name</label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  required
                />
              </div>
              <div className={styles.field}>
                <label>Description</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className={styles.field}>
                <label>Color</label>
                <input
                  type="color"
                  value={newProject.color}
                  onChange={(e) => setNewProject({ ...newProject, color: e.target.value })}
                />
              </div>
              <div className={styles.actions}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
