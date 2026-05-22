import { useEffect, useRef, useState } from 'react'
import { useUserStore } from '../store/userStore'

const quick = ['что делать прямо сейчас?', 'почему я застрял?', 'разбей задачу на шаги', 'создай задачу']

export default function Chat() {
  const { initTelegramUser, loadChat, sendChat, chatMessages, loading } = useUserStore()
  const [text, setText] = useState('')
  const endRef = useRef(null)
  useEffect(() => { initTelegramUser(); loadChat() }, [initTelegramUser, loadChat])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chatMessages, loading.chat])

  return <div className='page-shell page-enter'>
    <div className='title'>Orda чат</div>
    <div className='chat-list'>
      {chatMessages.length === 0 && !loading.chat && <div className='empty'>нет данных</div>}
      {chatMessages.map((m) => <div key={m.id} className={`bubble ${m.role === 'user' ? 'user' : 'assistant'} msg-enter`}>{m.content}<div className='ts'>{new Date(m.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div></div>)}
      {loading.chat && <div className='subtle'>...</div>}<div ref={endRef} />
    </div>
    <div className='quick-row'>{quick.map((q) => <button key={q} className='quick-btn' onClick={() => sendChat(q)}>{q}</button>)}</div>
    <div className='input-row'><input className='chat-input' placeholder='спросить наставника...' value={text} onChange={(e) => setText(e.target.value)} /><button className='send-btn' onClick={() => { sendChat(text); setText('') }}>↑</button></div>
  </div>
}
