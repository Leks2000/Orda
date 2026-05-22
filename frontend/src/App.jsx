import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'
import Briefing from './pages/Briefing'
import Settings from './pages/Settings'
import BottomNav from './components/BottomNav'
import NotificationsSettings from './pages/NotificationsSettings'

const Wrap = ({ children }) => <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>{children}</motion.div>

export default function App() {
  const location = useLocation()
  const hideNav = location.pathname.startsWith('/settings/')
  return (
    <div className='app-shell'>
      <AnimatePresence mode='wait'>
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<Wrap><Projects /></Wrap>} />
          <Route path='/projects' element={<Wrap><Projects /></Wrap>} />
          <Route path='/project/:id' element={<Wrap><ProjectDetail /></Wrap>} />
          <Route path='/chat' element={<Wrap><Chat /></Wrap>} />
          <Route path='/analytics' element={<Wrap><Analytics /></Wrap>} />
          <Route path='/settings/notifications' element={<Wrap><NotificationsSettings /></Wrap>} />
        </Routes>
      </AnimatePresence>
      {!hideNav && <BottomNav />}
    </div>
  )
}
