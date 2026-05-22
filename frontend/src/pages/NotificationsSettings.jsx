import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

export default function NotificationsSettings() {
  const nav = useNavigate()
  const { notifications, setNotification, saveNotifications } = useUserStore()
  return <div className='page-shell'>
    <div className='row'><button className='icon-btn' onClick={() => nav(-1)}>←</button><div className='title'>Уведомления</div></div>
    <div className='card'><div className='notif-grid'><button className={`pill ${notifications.mode === 'global' ? 'active' : ''}`} onClick={() => setNotification({ mode: 'global' })}>Общий таймер</button><button className={`pill ${notifications.mode === 'task' ? 'active' : ''}`} onClick={() => setNotification({ mode: 'task' })}>По задачам</button></div>
      {notifications.mode === 'global' ? <div>Каждые <input className='inline-input' type='number' value={notifications.interval} onChange={(e) => setNotification({ interval: Number(e.target.value) })} /> ч</div> : <div className='subtle'>Тогглы по проектам появятся после загрузки проектов.</div>}
      <button className='btn' onClick={saveNotifications}>Сохранить</button>
    </div>
  </div>
}
