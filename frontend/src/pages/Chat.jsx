import { useEffect, useState } from 'react'
import api from '../api/client'

export default function Chat() {
  const userId = localStorage.getItem('user_id') || ''
  const [history, setHistory] = useState([])
  const [message, setMessage] = useState('')

  const load = async () => {
    if (!userId) return
    const { data } = await api.get('/api/chat/history', { params: { user_id: userId } })
    setHistory(data)
  }

  useEffect(() => { load() }, [userId])

  const send = async () => {
    if (!message.trim() || !userId) return
    await api.post('/api/chat/message', { user_id: userId, message })
    setMessage('')
    load()
  }

  return <div style={{ padding: 12 }}>
    <h3>Чат</h3>
    {history.map(m => <div key={m.id} style={{ textAlign: m.role === 'user' ? 'right' : 'left' }}>{m.content}</div>)}
    <input value={message} onChange={e => setMessage(e.target.value)} placeholder='Спроси наставника' />
    <button onClick={send}>↑</button>
  </div>
}
