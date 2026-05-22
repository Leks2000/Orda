import { NavLink } from 'react-router-dom'

const tabs = [{ to: '/projects', label: 'проекты', icon: '□' }, { to: '/chat', label: 'чат', icon: '💬' }, { to: '/analytics', label: 'стата', icon: '▦' }]

export default function BottomNav() {
  return <nav className='bottom-nav'>{tabs.map((tab) => <NavLink key={tab.to} to={tab.to} className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}><span className='tab-icon'>{tab.icon}</span><span>{tab.label}</span></NavLink>)}</nav>
}
