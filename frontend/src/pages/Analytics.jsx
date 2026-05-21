import { useEffect, useState } from 'react'
import api from '../api/client'

export default function Analytics() {
  const userId = localStorage.getItem('user_id') || ''
  const [overview, setOverview] = useState(null)

  useEffect(() => {
    const run = async () => {
      if (!userId) return
      const { data } = await api.get('/api/analytics/overview', { params: { user_id: userId } })
      setOverview(data)
    }
    run()
  }, [userId])

  if (!overview) return <div style={{ padding: 12 }}>Нет данных</div>

  return <div style={{ padding: 12 }}>
    <h3>Аналитика</h3>
    <div>Открытых задач: {overview.open_tasks}</div>
    <div>Streak: {overview.streak}</div>
    <div>Узкое место: {overview.bottleneck}</div>
  </div>
}
