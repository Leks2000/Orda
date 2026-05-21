import { Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import Analytics from './pages/Analytics'
import Chat from './pages/Chat'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'

export default function App() {
  return (
    <div className='mx-auto flex h-[100dvh] w-full max-w-[390px] flex-col bg-white font-sans text-[#111]'>
      <main className='flex-1 overflow-y-auto'>
        <Routes>
          <Route path='/' element={<Projects />} />
          <Route path='/project/:id' element={<ProjectDetail />} />
          <Route path='/chat' element={<Chat />} />
          <Route path='/analytics' element={<Analytics />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}
