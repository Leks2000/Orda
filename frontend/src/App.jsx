import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'
import Briefing from './pages/Briefing'
import Settings from './pages/Settings'
import BottomNav from './components/BottomNav'

export default function App() {
  useEffect(() => {
    document.body.style.background = '#FFFFFF'
  }, [])

  return (
    <div style={{ maxWidth: 390, margin: '0 auto', minHeight: '100vh', background: '#FFFFFF', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', color: '#111111' }}>
      <Routes>
        <Route path='/' element={<Projects />} />
        <Route path='/project/:id' element={<ProjectDetail />} />
        <Route path='/chat' element={<Chat />} />
        <Route path='/analytics' element={<Analytics />} />
        <Route path='/briefing' element={<Briefing />} />
        <Route path='/settings' element={<Settings />} />
      </Routes>
      <BottomNav />
    </div>
  )
}
