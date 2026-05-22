import { Route, Routes, useLocation } from 'react-router-dom'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'
import BottomNav from './components/BottomNav'
import NotificationsSettings from './pages/NotificationsSettings'

export default function App() {
  const location = useLocation()
  const hideNav = location.pathname.startsWith('/settings/')
  return (
    <div className='app-shell'>
      <div className='page-enter'>
        <Routes>
          <Route path='/' element={<Projects />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/project/:id' element={<ProjectDetail />} />
          <Route path='/chat' element={<Chat />} />
          <Route path='/analytics' element={<Analytics />} />
          <Route path='/settings/notifications' element={<NotificationsSettings />} />
        </Routes>
      </div>
      {!hideNav && <BottomNav />}
    </div>
  )
}
