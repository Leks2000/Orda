import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useUserStore } from '../store/userStore'

const quick = ['что делать прямо сейчас?', 'почему я застрял?', 'разбей задачу на шаги', 'создай задачу']

export default function Chat() {
  const { initTelegramUser, loadChat, sendChat, chatMessages, loading } = useUserStore()
  const [text, setText] = useState('')
  const endRef = useRef(null)
  useEffect(() => { initTelegramUser(); loadChat() }, [initTelegramUser, loadChat])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chatMessages, loading.chat])

  return <div className='page-shell'>
    <div className='title'>Orda чат</div>
    <div className='chat-list'>
      {chatMessages.length === 0 && !loading.chat && <div className='empty'>нет данных</div>}
      {chatMessages.map((m) => <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={m.role === 'user' ? 'bubble user' : 'bubble assistant'}>{m.content}<div className='ts'>{new Date(m.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div></motion.div>)}
      {loading.chat && <div className='subtle'>...</div>}<div ref={endRef} />
    </div>
    <div className='quick-row'>{quick.map((q) => <button key={q} className='quick-btn' onClick={() => sendChat(q)}>{q}</button>)}</div>
    <div className='input-row'><input className='chat-input' placeholder='спросить наставника...' value={text} onChange={(e) => setText(e.target.value)} /><button className='send-btn' onClick={() => { sendChat(text); setText('') }}>↑</button></div>
  </div>
}
