import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

export default function Projects() {
  const { user, projects, addProject } = useUserStore()
  const [name, setName] = useState('')

  const onAdd = () => {
    if (!name.trim()) return
    addProject(name.trim())
    setName('')
  }

  const totalTasks = projects.reduce((sum, p) => sum + p.total, 0)

  return (
    <div className='p-3'>
      <header className='mb-3'>
        <div className='text-[14px] font-semibold'>Nastavnik</div>
        <h1 className='mt-2 text-[24px] font-semibold'>Привет, {user.firstName}</h1>
        <p className='text-[13px] text-[#888]'>{projects.length} активных проекта · {totalTasks} задач</p>
      </header>

      <div className='mb-3 flex gap-2'>
        <input className='h-10 flex-1 rounded-xl border border-[#111] px-3 text-[13px]' placeholder='Новый проект' value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={onAdd} className='h-10 w-10 rounded-xl bg-[#111] text-white'>+</button>
      </div>

      <div className='space-y-2'>
        {projects.map((project) => {
          const progress = project.total ? Math.round((project.done / project.total) * 100) : 0
          return (
            <Link key={project.id} to={`/project/${project.id}`} className='block rounded-xl border border-[#111] px-[14px] py-3'>
              <div className='mb-2 flex items-center justify-between text-[17px] font-semibold'>
                <span>{project.name}</span>
                <span className='rounded-full border border-[#111] px-2 py-0.5 text-[10px] font-medium'>{project.total} задач</span>
              </div>
              <div className='h-[3px] w-full bg-[#E8E8E8]'>
                <div className='h-[3px] bg-[#111]' style={{ width: `${progress}%` }} />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
