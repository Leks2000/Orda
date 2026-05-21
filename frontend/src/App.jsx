import { Routes, Route } from 'react-router-dom'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'
import BottomNav from './components/BottomNav'

export default function App() {
  return (
    <div style={{ maxWidth: 390, margin: '0 auto', fontFamily: '-apple-system,Roboto,sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, background: '#fff' }}>
        <Routes>
          <Route path='/' element={<Projects />} />
          <Route path='/project/:id' element={<ProjectDetail />} />
          <Route path='/chat' element={<Chat />} />
          <Route path='/analytics' element={<Analytics />} />
        </Routes>
      </div>
      <BottomNav />
    </div>
  )
}
