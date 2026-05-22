import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const tabs = [{ to: '/projects', label: 'проекты', icon: '□' }, { to: '/chat', label: 'чат', icon: '💬' }, { to: '/analytics', label: 'стата', icon: '▦' }]

export default function BottomNav() {
  return <nav className='bottom-nav'>{tabs.map((tab) => <NavLink key={tab.to} to={tab.to} className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}><motion.span whileTap={{ scale: 0.85 }} transition={{ type: 'spring' }}>{tab.icon}</motion.span><span>{tab.label}</span></NavLink>)}</nav>
}
