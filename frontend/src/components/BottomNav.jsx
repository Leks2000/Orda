import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'проекты' },
  { to: '/chat', label: 'чат' },
  { to: '/analytics', label: 'стата' },
]

export default function BottomNav() {
  return (
    <nav className='grid h-[52px] grid-cols-3 border-t border-[#111] bg-white'>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `flex items-center justify-center text-[12px] ${isActive ? 'font-semibold' : 'font-normal'}`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  )
}
