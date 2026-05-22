import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useUserStore } from '../store/userStore'

const QUICK_ACTIONS = ['что делать прямо сейчас?', 'разбей на шаги', 'создай задачу: позвонить клиенту', 'что блокирует прогресс?']

const coachComment = (done, open) => {
  if (done > open) return '🔥 Всё заебись, темп отличный — продолжаем ебашить.'
  if (open > done * 2) return '⚡ Поднажми: много открытых задач, бери по одной и закрывай.'
  return '💪 Нормальный ритм. Держи фокус и закрой ещё 1 задачу сегодня.'
}

export default function Chat() {
  const history = useUserStore((s) => s.chatMessages)
  const tasksByProject = useUserStore((s) => s.tasksByProject)
  const projects = useUserStore((s) => s.projects)
  const pushMessage = useUserStore((s) => s.pushMessage)
  const setTaskStatus = useUserStore((s) => s.setTaskStatus)
  const moveTask = useUserStore((s) => s.moveTask)
  const addTaskFromChat = useUserStore((s) => s.addTaskFromChat)
  const [message, setMessage] = useState('')

  const activeProjectId = projects[0]?.id
  const chatTasks = tasksByProject[activeProjectId] || []
  const openTasksCount = useMemo(() => chatTasks.filter((task) => task.status !== 'done').length, [chatTasks])
  const doneTasksCount = chatTasks.length - openTasksCount

  const send = (override) => {
    const text = (override || message).trim()
    if (!text) return
    pushMessage({ id: `u-${Date.now()}`, role: 'user', content: text })
    addTaskFromChat(activeProjectId, text)
    setMessage('')
  }

  return (
    <div className='page-shell'>
      <div className='header-row'>
        <div className='title'>Наставник</div>
        <div className='subtle'>{openTasksCount} задач в фокусе</div>
      </div>

      <div className='coach-banner'>{coachComment(doneTasksCount, openTasksCount)}</div>

      <div className='chat-list'>
        {history.length === 0 && <div className='empty-chat'>Чат пуст. Напиши сообщение, и я помогу разложить всё по задачам.</div>}
        {history.map((m) => (
          <div key={m.id} className={`bubble ${m.role === 'user' ? 'user' : 'assistant'}`}>
            {m.content}
          </div>
        ))}
      </div>

      <div className='card'>
        <div className='card-title'>Задачи в чате</div>
        {chatTasks.map((task) => (
          <div key={task.id} className='chat-task-row'>
            <button
              onClick={() => setTaskStatus(activeProjectId, task.id, task.status === 'done' ? 'in_progress' : 'done')}
              className='task-toggle-btn'
            >
              {task.status === 'done' ? '✅ ' : '⬜ '}{task.title}
            </button>
            <button onClick={() => moveTask(activeProjectId, task.id, 'up')} className='icon-btn'>↑</button>
            <button onClick={() => moveTask(activeProjectId, task.id, 'down')} className='icon-btn'>↓</button>
          </div>
        ))}
      </div>

      <div className='quick-row'>
        {QUICK_ACTIONS.map((q) => (
          <button key={q} onClick={() => send(q)} className='quick-btn'>{q}</button>
        ))}
      </div>

      <div className='input-row'>
        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder='например: создай задачу написать ТЗ' className='chat-input' />
        <button onClick={() => send()} className='send-btn'>↑</button>
      </div>
    </div>
    <div className='quick-row'>{quick.map((q) => <button key={q} className='quick-btn' onClick={() => sendChat(q)}>{q}</button>)}</div>
    <div className='input-row'><input className='chat-input' placeholder='спросить наставника...' value={text} onChange={(e) => setText(e.target.value)} /><button className='send-btn' onClick={() => { sendChat(text); setText('') }}>↑</button></div>
  </div>
}
