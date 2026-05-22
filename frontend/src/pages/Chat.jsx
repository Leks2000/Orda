import { useState } from 'react'
import { useUserStore } from '../store/userStore'
import {useState, useMemo } from 'react'

const QUICK_ACTIONS = ['что делать прямо сейчас?', 'разбей на шаги', 'что блокирует прогресс?', 'с чего начать?']
const buttonStyle = { whiteSpace: 'nowrap', background: '#fff', color: '#111', border: '1px solid #111', borderRadius: 20, fontSize: 11, padding: '7px 12px', cursor: 'pointer' }

export default function Chat() {
  const history = useUserStore((s) => s.chatMessages)
  const pushMessage = useUserStore((s) => s.pushMessage)
  const [message, setMessage] = useState('')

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
  )
}
