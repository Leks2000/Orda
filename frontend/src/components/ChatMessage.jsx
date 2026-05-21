export default function ChatMessage({ role, content }) {
  const isUser = role === 'user'

  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: 8 }}>
      <div
        style={{
          maxWidth: isUser ? '80%' : '90%',
          background: isUser ? '#111' : '#F5F5F5',
          color: isUser ? '#fff' : '#111',
          border: isUser ? '1px solid #111' : '1px solid #E0E0E0',
          borderRadius: isUser ? '10px 10px 2px 10px' : '10px 10px 10px 2px',
          padding: '8px 10px',
          fontSize: 13,
          lineHeight: 1.4,
        }}
      >
        {content}
      </div>
    </div>
  )
}
