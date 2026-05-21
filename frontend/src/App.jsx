import { Routes, Route, Link } from 'react-router-dom'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'

export default function App(){
  return <div style={{maxWidth:390,margin:'0 auto',fontFamily:'-apple-system,Roboto,sans-serif'}}>
    <Routes>
      <Route path='/' element={<Projects/>}/>
      <Route path='/project/:id' element={<ProjectDetail/>}/>
      <Route path='/chat' element={<Chat/>}/>
      <Route path='/analytics' element={<Analytics/>}/>
    </Routes>
    <nav style={{display:'flex',justifyContent:'space-around',borderTop:'1px solid #111',padding:8}}>
      <Link to='/'>проекты</Link><Link to='/chat'>чат</Link><Link to='/analytics'>стата</Link>
    </nav>
  </div>
}
