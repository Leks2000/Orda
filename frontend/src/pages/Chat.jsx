import { useEffect, useState } from 'react'
import api from '../api/client'
import ChatMessage from '../components/ChatMessage'
import { useUserStore } from '../store/userStore'

const QUICK_ACTIONS = [
  'что делать прямо сейчас?',
  'почему я застрял?',
  'разбей задачу на шаги',
  'что блокирует прогресс?',
]

export default function Chat() {
  const userId = useUserStore((s) => s.userId)
  const [history, setHistory] = useState([])
  const [message, setMessage] = useState('')

  const send = (text) => {
    const message = text ?? input
    if (!message.trim()) return
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: message }])
    setInput('')
  }

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Привет. У тебя 12 открытых задач и 4 проекта. Юос ближе всего к релизу.' },
    { id: 2, role: 'user', content: 'что делать прямо сейчас?' },
    { id: 3, role: 'assistant', content: 'Сделай «финальный монтаж объекта №17». Это разблокирует выпуск сегодня.' },
  ])
  const [input, setInput] = useState('')

  const send = async (overrideText) => {
    const text = (overrideText ?? message).trim()
    if (!text || !userId) return
    await api.post('/api/chat/message', { user_id: userId, message: text })
    setMessage('')
    await load()
  }

  return (
    <div style={{ padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <h3 style={{ margin: 0, fontSize: 14 }}>Наставник</h3>
        <span style={{ fontSize: 11, color: '#888' }}>знает контекст</span>
      </div>

      <div style={{ minHeight: 280, maxHeight: 420, overflowY: 'auto', border: '1px solid #E0E0E0', borderRadius: 10, padding: 10 }}>
        {history.map((m) => <ChatMessage key={m.id} role={m.role} content={m.content} />)}
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginTop: 10, paddingBottom: 4 }}>
        {QUICK_ACTIONS.map((text) => (
          <button key={text} onClick={() => send(text)} style={{ whiteSpace: 'nowrap', border: '1px solid #111', borderRadius: 20, padding: '4px 10px', background: '#fff', fontSize: 11 }}>
            {text}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <input
          style={{ flex: 1, border: '1px solid #111', borderRadius: 24, padding: '8px 12px', fontSize: 13 }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='спросить наставника...'
        />
        <button onClick={() => send()} style={{ width: 34, height: 34, borderRadius: 17, background: '#111', color: '#fff', border: '1px solid #111' }}>↑</button>
      </div>
    </div>
  )
}
