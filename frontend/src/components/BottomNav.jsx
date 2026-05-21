import { NavLink } from 'react-router-dom'

const linkStyle = ({ isActive }) => ({
  textDecoration: 'none',
  color: '#111',
  fontSize: 12,
  fontWeight: isActive ? 600 : 400,
})

export default function BottomNav() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #111', height: 52, alignItems: 'center', background: '#fff' }}>
      <NavLink to='/' style={linkStyle}>проекты</NavLink>
      <NavLink to='/chat' style={linkStyle}>чат</NavLink>
      <NavLink to='/analytics' style={linkStyle}>стата</NavLink>
    </nav>
  )
}
