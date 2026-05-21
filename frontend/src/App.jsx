import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'
import BottomNav from './components/BottomNav'
import useTelegram from './hooks/useTelegram'
import api from './api/client'
import { useUserStore } from './store/userStore'

export default function App() {
  const { initData, unsafeUser } = useTelegram()
  const userId = useUserStore((s) => s.userId)
  const setUserId = useUserStore((s) => s.setUserId)

  useEffect(() => {
    const bootstrap = async () => {
      if (userId) return
      if (initData) {
        try {
          const { data } = await api.post('/api/auth/telegram', { init_data: initData })
          setUserId(data.id)
          return
        } catch {
          // fallback below
        }
      }

      // Dev fallback: create pseudo user id from telegram unsafe data if available
      if (unsafeUser?.id && !userId) {
        // This fallback keeps app usable outside Telegram auth while backend auth fails in local browser
        localStorage.setItem('tg_dev_user_id', String(unsafeUser.id))
      }
    }
    bootstrap()
  }, [initData, unsafeUser, userId, setUserId])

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
