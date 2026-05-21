import { useState } from 'react'
import ChatMessage from '../components/ChatMessage'

const quickActions = [
  'что делать прямо сейчас?',
  'почему я застрял?',
  'разбей задачу на шаги',
  'что блокирует прогресс?',
]

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Привет. У тебя 12 открытых задач и 4 проекта. Юос ближе всего к релизу.' },
    { id: 2, role: 'user', content: 'что делать прямо сейчас?' },
    { id: 3, role: 'assistant', content: 'Сделай «финальный монтаж объекта №17». Это разблокирует выпуск сегодня.' },
  ])
  const [input, setInput] = useState('')

  const send = (text) => {
    const message = text ?? input
    if (!message.trim()) return
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: message }])
    setInput('')
  }

  return (
    <div className='flex h-full flex-col p-3'>
      <div className='mb-2 flex items-center justify-between'>
        <h2 className='text-[14px] font-semibold'>Наставник</h2>
        <span className='text-[11px] text-[#888]'>знает контекст</span>
      </div>

      <div className='flex-1 overflow-y-auto'>
        {messages.map((m) => (
          <ChatMessage key={m.id} role={m.role} content={m.content} />
        ))}
      </div>

      <div className='mb-2 flex gap-2 overflow-x-auto py-1'>
        {quickActions.map((q) => (
          <button
            key={q}
            onClick={() => send(q)}
            className='whitespace-nowrap rounded-full border border-[#111] px-3 py-1 text-[12px]'
          >
            {q}
          </button>
        ))}
      </div>

      <div className='flex items-center rounded-[24px] border border-[#111] px-2'>
        <input
          className='h-10 flex-1 text-[13px] outline-none'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='спросить наставника...'
        />
        <button onClick={() => send()} className='h-[26px] w-[26px] rounded-full bg-[#111] text-white'>
          ↑
        </button>
      </div>
    </div>
  )
}
