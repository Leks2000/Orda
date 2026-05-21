export default function ChatMessage({ role, content }) {
  const isUser = role === 'user'
  return (
    <div className={`mb-2 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[90%] rounded-[10px] border px-3 py-2 text-[13px] ${isUser ? 'rounded-br-[2px] border-[#111] bg-[#111] text-white' : 'rounded-bl-[2px] border-[#E0E0E0] bg-[#F5F5F5] text-[#111]'}`}>
        {content}
      </div>
    </div>
  )
}
