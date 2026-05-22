export default function Analytics() {
  const bars = [3, 6, 8, 4, 10, 7, 2]
  const days = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс']

  return (
    <div style={{ padding: 14, paddingBottom: 84 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 32, fontWeight: 700 }}>Статистика</div>
        <div style={{ fontSize: 12, color: '#888888' }}>май 2026</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
        <div style={{ border: '1px solid #E0E0E0', borderRadius: 16, padding: 10 }}><div style={{ fontSize: 30, fontWeight: 700 }}>12</div><div style={{ fontSize: 12, color: '#888888' }}>задач открыто</div></div>
        <div style={{ border: '1px solid #E0E0E0', borderRadius: 16, padding: 10 }}><div style={{ fontSize: 30, fontWeight: 700 }}>7</div><div style={{ fontSize: 12, color: '#888888' }}>streak дней</div></div>
      </div>

      <div style={{ borderTop: '1px solid #E0E0E0', marginTop: 12, paddingTop: 10 }}>
        <div style={{ fontSize: 12, color: '#888888', fontWeight: 700, marginBottom: 8 }}>АКТИВНОСТЬ ЗА НЕДЕЛЮ</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'end', height: 90 }}>
          {bars.map((bar, i) => <div key={days[i]} style={{ width: 24, textAlign: 'center' }}><div style={{ height: bar * 7, background: i === 3 || i === 6 ? '#D0D0D0' : '#111111', borderRadius: 4 }} /><div style={{ fontSize: 11, color: '#888888', marginTop: 5 }}>{days[i]}</div></div>)}
        </div>
      </div>

      <div style={{ borderTop: '1px solid #E0E0E0', marginTop: 12, paddingTop: 10 }}>
        <div style={{ fontSize: 12, color: '#888888', fontWeight: 700, marginBottom: 8 }}>УЗКОЕ МЕСТО</div>
        <div style={{ border: '1px solid #E0E0E0', borderRadius: 16, padding: 10, fontSize: 24, fontWeight: 700 }}>Keira стоит 18 дней. <div style={{ fontSize: 12, color: '#888888', marginTop: 6 }}>0 задач закрыто за последние 3 недели</div></div>
      </div>
    </div>
  )
}
