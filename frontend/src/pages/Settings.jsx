import { useUserStore } from '../store/userStore'

export default function Settings() {
  const settings = useUserStore((s) => s.settings)
  const updateSettings = useUserStore((s) => s.updateSettings)

  return (
    <div style={{ padding: 14, paddingBottom: 84, background: '#fff', minHeight: '100vh' }}>
      <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Настройки</div>

      <div style={{ border: '1px solid #E0E0E0', borderRadius: 16, padding: 12, marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Daily reminder</span>
          <button onClick={() => updateSettings({ dailyReminder: !settings.dailyReminder })} style={{ border: '1px solid #111', borderRadius: 20, background: '#fff', color: '#111', padding: '4px 10px' }}>{settings.dailyReminder ? 'ON' : 'OFF'}</button>
        </div>
        <div style={{ marginTop: 10 }}>
          <input type='time' value={settings.reminderTime} onChange={(e) => updateSettings({ reminderTime: e.target.value })} disabled={!settings.dailyReminder} style={{ border: '1px solid #111', borderRadius: 10, padding: '6px 8px', background: '#fff', color: '#111' }} />
        </div>
      </div>

      <div style={{ border: '1px solid #E0E0E0', borderRadius: 16, padding: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Session summary</span>
          <button onClick={() => updateSettings({ sessionSummary: !settings.sessionSummary })} style={{ border: '1px solid #111', borderRadius: 20, background: '#fff', color: '#111', padding: '4px 10px' }}>{settings.sessionSummary ? 'ON' : 'OFF'}</button>
        </div>
      </div>
    </div>
  )
}
