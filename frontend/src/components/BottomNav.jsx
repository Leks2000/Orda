import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/projects', label: 'проекты', icon: '◻︎' },
  { to: '/chat', label: 'чат', icon: '💬' },
  { to: '/analytics', label: 'стата', icon: '▥' },
]

export default function BottomNav() {
  return (
    <nav style={{ position: 'fixed', left: '50%', transform: 'translateX(-50%)', bottom: 0, width: '100%', maxWidth: 390, background: '#fff', borderTop: '1px solid #E0E0E0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', padding: '6px 8px 8px', zIndex: 5 }}>
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} style={({ isActive }) => ({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, color: isActive ? '#111111' : '#888888', fontSize: 11, textDecoration: 'none' })}>
          <span style={{ fontSize: 14 }}>{tab.icon}</span>
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
