import { useEffect } from 'react'
import { useUserStore } from '../store/userStore'

const days = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс']

export default function Analytics() {
  const { initTelegramUser, loadAnalytics, analytics } = useUserStore()
  useEffect(() => { initTelegramUser(); loadAnalytics() }, [initTelegramUser, loadAnalytics])
  const bars = analytics?.week_activity || [0, 0, 0, 0, 0, 0, 0]
  return <div className='page-shell'>
    <div className='row'><div className='title'>Статистика</div><div className='subtle'>май 2026</div></div>
    <div className='stats-grid'><div className='card'><div className='stat-num'>{analytics?.open_tasks ?? 0}</div><div className='subtle'>задач открыто</div></div><div className='card'><div className='stat-num'>{analytics?.streak_days ?? 0}</div><div className='subtle'>streak дней</div></div></div>
    <div className='card'><div className='subtle'>АКТИВНОСТЬ ЗА НЕДЕЛЮ</div><div className='bars'>{bars.map((b, i) => <div key={days[i]} className='bar-wrap'><div className='bar' style={{ height: `${b * 10}px` }} /><span>{days[i]}</span></div>)}</div></div>
    <div className='card'><div className='subtle'>УЗКОЕ МЕСТО</div><b>{analytics?.bottleneck_project || 'нет данных'}</b><div className='subtle'>{analytics?.bottleneck_text || 'нет данных'}</div></div>
  </div>
}
