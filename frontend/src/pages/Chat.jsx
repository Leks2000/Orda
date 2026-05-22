import { useState } from 'react'
import { useUserStore } from '../store/userStore'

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
    setMessage('')
  }

  return (
    <div style={{ padding: 14, paddingBottom: 84, background: '#fff', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <div style={{ color: '#888888', fontSize: 11 }}>знает контекст</div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {history.map((m) => (
          <div key={m.id} style={{ maxWidth: '82%', alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? '#fff' : '#F5F5F5', color: '#111111', borderRadius: 14, padding: '12px 14px', fontSize: 14, border: '1px solid #111' }}>
            {m.content}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
        {QUICK_ACTIONS.map((q) => <button key={q} onClick={() => send(q)} style={buttonStyle}>{q}</button>)}
      </div>

      <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder='спросить наставника...' style={{ width: '100%', border: '1px solid #111111', borderRadius: 24, padding: '10px 14px', fontSize: 14, background: '#fff', color: '#111' }} />
        <button onClick={() => send()} style={{ width: 36, height: 36, borderRadius: 18, border: '1px solid #111', background: '#fff', color: '#111', fontWeight: 700, cursor: 'pointer' }}>↑</button>
      </div>
    </div>
  )
}
