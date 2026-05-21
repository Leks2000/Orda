import { useState } from 'react'
import { useUserStore } from '../store/userStore'

const QUICK_ACTIONS = ['что делать прямо сейчас?', 'разбей на шаги', 'что блокирует прогресс?', 'с чего начать?']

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
    <div style={{ padding: 14, paddingBottom: 84 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>Наставник</div>
        <div style={{ color: '#888888', fontSize: 11 }}>знает контекст</div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {history.map((m) => (
          <div key={m.id} style={{ maxWidth: '82%', alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? '#111111' : '#F5F5F5', color: m.role === 'user' ? '#fff' : '#111111', borderRadius: 14, padding: '12px 14px', fontSize: 14, border: m.role === 'assistant' ? '1px solid #E0E0E0' : 'none' }}>
            {m.content}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
        {QUICK_ACTIONS.map((q) => (
          <button key={q} onClick={() => send(q)} style={{ whiteSpace: 'nowrap', background: '#111111', color: '#fff', border: 'none', borderRadius: 20, fontSize: 11, padding: '7px 12px' }}>{q}</button>
        ))}
      </div>

      <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder='спросить наставника...' style={{ width: '100%', border: '1px solid #111111', borderRadius: 24, padding: '10px 14px', fontSize: 14 }} />
        <button onClick={() => send()} style={{ width: 36, height: 36, borderRadius: 18, border: 'none', background: '#111111', color: '#fff', fontWeight: 700 }}>↑</button>
      </div>
    </div>
  )
}
