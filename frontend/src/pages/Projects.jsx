import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUserStore } from '../store/userStore'

export default function Projects() {
  const [newProject, setNewProject] = useState('')
  const [editProjectId, setEditProjectId] = useState(null)
  const [editName, setEditName] = useState('')
  const [open, setOpen] = useState(false)

  const {
    initTelegramUser,
    projects,
    tasksByProject,
    firstName,
    addProjectLocal,
    renameProjectLocal,
    deleteProjectLocal,
  } = useUserStore()

  useEffect(() => {
    initTelegramUser()
  }, [initTelegramUser])

  const openTasks = useMemo(
    () => Object.values(tasksByProject).flat().filter((t) => t.status !== 'done').length,
    [tasksByProject]
  )
  const { initTelegramUser, projects, tasksByProject, firstName, addProjectLocal, renameProjectLocal, deleteProjectLocal } = useUserStore()
  useEffect(() => { initTelegramUser() }, [initTelegramUser])

  const openTasks = useMemo(() => Object.values(tasksByProject).flat().filter((t) => t.status !== 'done').length, [tasksByProject])

  const saveNewProject = () => {
    if (!newProject.trim()) return
    addProjectLocal(newProject)
    setNewProject('')
    setOpen(false)
  }

  return (
    <div className='page-shell'>
      <div className='brand'>Orda</div>
      <div className='hero'>Привет, {firstName}</div>
      <div className='subtle'>{projects.length} активных проекта · {openTasks} задач</div>

      {projects.length === 0 ? (
        <div className='empty'>Нет проектов. Создай первый.</div>
      ) : (
        <motion.div initial='hidden' animate='show' variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
          {projects.map((p) => {
            const tasks = tasksByProject[p.id] || []
            const done = tasks.filter((t) => t.status === 'done').length
            const total = Math.max(tasks.length, 1)
            const progress = (done / total) * 100

            return (
              <motion.div key={p.id} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <div className='card project-card'>
                  <div className='row'>
                    <Link to={`/project/${p.id}`}>
                      <b>{p.name}</b>
                    </Link>
                    <span className='pill'>{tasks.length} задачи</span>
                  </div>

                  <div className='progress'>
                    <div style={{ width: `${progress}%` }} />
                  </div>

                  <div className='project-actions'>
                    <button className='btn-outline small-btn' onClick={() => { setEditProjectId(p.id); setEditName(p.name) }}>
                      Редактировать
                    </button>
                    <button className='btn-outline small-btn' onClick={() => deleteProjectLocal(p.id)}>
                      Удалить
                    </button>
                  </div>

                  {editProjectId === p.id && (
                    <div className='edit-row'>
                      <input value={editName} onChange={(e) => setEditName(e.target.value)} className='chat-input' />
                      <button
                        className='btn-outline small-btn'
                        onClick={() => {
                          renameProjectLocal(p.id, editName)
                          setEditProjectId(null)
                        }}
                      >
                        Сохранить
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      <button className='fab btn-outline' onClick={() => setOpen(true)}>+</button>

      {open && (
        <div className='sheet'>
          <div className='card'>
            <input
              value={newProject}
              onChange={(e) => setNewProject(e.target.value)}
              placeholder='Название проекта'
              className='chat-input'
            />
            <div className='row'>
              <button className='btn-outline' onClick={saveNewProject}>Добавить</button>
              <button className='btn-outline' onClick={() => setOpen(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
  return <div className='page-shell'>
    <div className='brand'>Orda</div><div className='hero'>Привет, {firstName}</div><div className='subtle'>{projects.length} активных проекта · {openTasks} задач</div>
    {projects.length === 0 ? <div className='empty'>Нет проектов. Создай первый.</div> :
      <motion.div initial='hidden' animate='show' variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
        {projects.map((p) => {
          const tasks = tasksByProject[p.id] || []
          const done = tasks.filter((t) => t.status === 'done').length
          const total = Math.max(tasks.length, 1)
          const progress = (done / total) * 100

          return <motion.div key={p.id} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
            <div className='card project-card'>
              <div className='row'>
                <Link to={`/project/${p.id}`}><b>{p.name}</b></Link>
                <span className='pill'>{tasks.length} задачи</span>
              </div>
              <div className='progress'><div style={{ width: `${progress}%` }} /></div>
              <div className='project-actions'>
                <button className='btn-outline small-btn' onClick={() => { setEditProjectId(p.id); setEditName(p.name) }}>Редактировать</button>
                <button className='btn-outline small-btn' onClick={() => deleteProjectLocal(p.id)}>Удалить</button>
              </div>
              {editProjectId === p.id && <div className='edit-row'><input value={editName} onChange={(e) => setEditName(e.target.value)} className='chat-input' /><button className='btn-outline small-btn' onClick={() => { renameProjectLocal(p.id, editName); setEditProjectId(null) }}>Сохранить</button></div>}
            </div>
          </motion.div>
        })}
      </motion.div>}
    <button className='fab btn-outline' onClick={() => setOpen(true)}>+</button>
    {open && <div className='sheet'><div className='card'><input value={newProject} onChange={(e) => setNewProject(e.target.value)} placeholder='Название проекта' className='chat-input' /><div className='row'><button className='btn-outline' onClick={saveNewProject}>Добавить</button><button className='btn-outline' onClick={() => setOpen(false)}>Закрыть</button></div></div></div>}
  </div>
}
