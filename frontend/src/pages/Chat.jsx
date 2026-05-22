import { useMemo, useState } from 'react'
import { useUserStore } from '../store/userStore'

const QUICK_ACTIONS = ['что делать прямо сейчас?', 'разбей на шаги', 'что блокирует прогресс?', 'с чего начать?']

const coachComment = (doneCount, openCount) => {
  if (openCount === 0) return 'Сейчас чисто. Добавь задачу из чата — разложим по шагам.'
  if (doneCount === 0) return 'Стартуем с самого простого шага. Закроем один пункт — появится инерция.'
  if (doneCount >= openCount) return 'Отличный темп. Дожми финиш и закрепи результат.'
  return 'Нормальный прогресс. Держи фокус на 1-2 задачах и не распыляйся.'
}

export default function Chat() {
  const history = useUserStore((s) => s.chatMessages)
  const projects = useUserStore((s) => s.projects)
  const tasksByProject = useUserStore((s) => s.tasksByProject)
  const pushMessage = useUserStore((s) => s.pushMessage)
  const askMentor = useUserStore((s) => s.askMentor)
  const addTaskFromChat = useUserStore((s) => s.addTaskFromChat)
  const setTaskStatus = useUserStore((s) => s.setTaskStatus)
  const moveTask = useUserStore((s) => s.moveTask)
  const [message, setMessage] = useState('')

  const activeProjectId = projects[0]?.id
  const chatTasks = useMemo(() => {
    if (!activeProjectId) return []
    return tasksByProject[activeProjectId] || []
  }, [activeProjectId, tasksByProject])

  const chatTasks = useMemo(() => (activeProjectId ? tasksByProject[activeProjectId] || [] : []), [activeProjectId, tasksByProject])
  const openTasksCount = chatTasks.filter((task) => task.status !== 'done').length
  const doneTasksCount = chatTasks.filter((task) => task.status === 'done').length

  const send = (override) => {
    const text = (override || message).trim()
    if (!text) return

    pushMessage({ id: `u-${Date.now()}`, role: 'user', content: text })
    if (activeProjectId) {
      addTaskFromChat(activeProjectId, text)
    }
    setMessage('')

    askMentor(text)
      .then((reply) => {
        if (reply) pushMessage({ id: `a-${Date.now()}`, role: 'assistant', content: reply })
      })
      .catch(() => {
        pushMessage({
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: 'LLM сейчас недоступна. Проверь GROQ_API_KEY и VITE_API_URL.',
        })
      })
    if (activeProjectId) addTaskFromChat(activeProjectId, text)
    setMessage('')

    try {
      const reply = await askMentor(text)
      if (reply) pushMessage({ id: `a-${Date.now()}`, role: 'assistant', content: reply })
    } catch (_) {
      pushMessage({ id: `a-${Date.now()}`, role: 'assistant', content: 'LLM сейчас недоступна. Проверь GROQ_API_KEY и VITE_API_URL.' })
    }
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
        {chatTasks.length === 0 && <div className='subtle'>Нет задач в выбранном проекте.</div>}
        {chatTasks.map((task) => (
          <div key={task.id} className='chat-task-row'>
            <button
              onClick={() => setTaskStatus(activeProjectId, task.id, task.status === 'done' ? 'in_progress' : 'done')}
              className='task-toggle-btn'
            >
              {task.status === 'done' ? '✅ ' : '⬜ '}
              {task.title}
            </button>
            <button onClick={() => moveTask(activeProjectId, task.id, 'up')} className='icon-btn'>↑</button>
            <button onClick={() => moveTask(activeProjectId, task.id, 'down')} className='icon-btn'>↓</button>
          </div>
        ))}
      </div>

      <div className='quick-row'>
        {QUICK_ACTIONS.map((q) => (
          <button key={q} onClick={() => send(q)} className='quick-btn btn-outline'>
            {q}
          </button>
          <button key={q} onClick={() => send(q)} className='quick-btn btn-outline'>{q}</button>
        ))}
      </div>

      <div className='input-row'>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='например: создай задачу написать ТЗ'
          className='chat-input'
        />
        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder='например: создай задачу написать ТЗ' className='chat-input' />
        <button onClick={() => send()} className='send-btn btn-outline'>↑</button>
      </div>
    </div>
  )
}
