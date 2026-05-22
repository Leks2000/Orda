import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', icon: '▦' },
  { to: '/chat', icon: '◔' },
  { to: '/analytics', icon: '◫' },
  { to: '/settings', icon: '⚙' },
]

export default function BottomNav() {
  return (
    <nav style={{ position: 'fixed', left: '50%', transform: 'translateX(-50%)', bottom: 0, width: '100%', maxWidth: 390, background: '#fff', borderTop: '1px solid #E0E0E0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', padding: '8px 8px 10px', zIndex: 5 }}>
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} style={({ isActive }) => ({ display: 'flex', alignItems: 'center', justifyContent: 'center', color: isActive ? '#111111' : '#888888', textDecoration: 'none', fontSize: 18 })}>
          <span>{tab.icon}</span>
        </NavLink>
      ))}
    </nav>
  )
}
