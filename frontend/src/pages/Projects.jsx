import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUserStore } from '../store/userStore'

export default function Projects() {
  const [newProject, setNewProject] = useState('')
  const [open, setOpen] = useState(false)
  const { initTelegramUser, loadProjects, projects, tasksByProject, firstName } = useUserStore()

  useEffect(() => { initTelegramUser(); loadProjects() }, [initTelegramUser, loadProjects])

  const openTasks = useMemo(() => Object.values(tasksByProject).flat().filter((t) => t.status !== 'done').length, [tasksByProject])

  return <div className='page-shell'>
    <div className='brand'>Orda</div><div className='hero'>Привет, {firstName}</div><div className='subtle'>{projects.length} активных проекта · {openTasks} задач</div>
    {projects.length === 0 ? <div className='empty'>Нет проектов. Создай первый.</div> :
      <motion.div initial='hidden' animate='show' variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
        {projects.map((p) => {
          const tasks = tasksByProject[p.id] || []
          const done = tasks.filter((t) => t.status === 'done').length
          const total = Math.max(tasks.length, 1)
          const progress = (done / total) * 100
          return <motion.div key={p.id} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}><Link to={`/project/${p.id}`} className='card project-card'><div className='row'><b>{p.name}</b><span className='pill'>{tasks.length} задачи</span></div><div className='progress'><div style={{ width: `${progress}%` }} /></div></Link></motion.div>
        })}
      </motion.div>}
    <button className='fab' onClick={() => setOpen(true)}>+</button>
    {open && <div className='sheet'><div className='card'><input value={newProject} onChange={(e) => setNewProject(e.target.value)} placeholder='Название проекта' className='chat-input' /><button className='btn' onClick={() => setOpen(false)}>Закрыть</button></div></div>}
  </div>
}
