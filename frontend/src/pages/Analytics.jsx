import { useEffect, useMemo, useState } from 'react'
import api from '../api/client'
import { useUserStore } from '../store/userStore'

export default function Analytics() {
  const userId = useUserStore((s) => s.userId)
  const [overview, setOverview] = useState(null)
  const [activity, setActivity] = useState([])

  useEffect(() => {
    const run = async () => {
      if (!userId) return
      const [o, a] = await Promise.all([
        api.get('/api/analytics/overview', { params: { user_id: userId } }),
        api.get('/api/analytics/activity', { params: { user_id: userId } }),
      ])
      setOverview(o.data)
      setActivity(a.data)
    }
    run()
  }, [userId])

  const last7 = useMemo(() => activity.slice(-7), [activity])
  const maxDone = Math.max(1, ...last7.map((d) => d.done || 0))

  if (!overview) return <div style={{ padding: 12 }}>Нет данных (добавь user_id на экране проектов)</div>

  return (
    <div style={{ padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Статистика</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div style={{ border: '1px solid #111', borderRadius: 12, padding: 10 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{overview.open_tasks}</div>
          <div style={{ fontSize: 11, color: '#888' }}>задач открыто</div>
        </div>
        <div style={{ border: '1px solid #111', borderRadius: 12, padding: 10 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{overview.streak}</div>
          <div style={{ fontSize: 11, color: '#888' }}>streak дней</div>
        </div>
      </div>

      <div style={{ marginTop: 14, borderTop: '1px solid #E0E0E0', paddingTop: 10 }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>АКТИВНОСТЬ ЗА НЕДЕЛЮ</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 90 }}>
          {last7.map((d) => (
            <div key={d.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 24 }}>
              <div style={{ width: 24, height: `${Math.max(6, (d.done / maxDone) * 70)}px`, background: '#111', borderRadius: 4 }} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 14, borderTop: '1px solid #E0E0E0', paddingTop: 10 }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>УЗКОЕ МЕСТО</div>
        <div style={{ border: '1px solid #111', borderRadius: 12, padding: 10 }}>{overview.bottleneck}</div>
      </div>
    </div>
  )
}
