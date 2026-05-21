export default function Briefing() {
  const items = [
    { id: '01', text: 'Объект №17 — монтаж блокирует выпуск. Ты уже откладываешь 3 дня. Сегодня закрываем.', tag: '↑ высокий' },
    { id: '02', text: 'Лося — RuStore билд. Последняя задача перед сабмитом. ~1 час работы.', tag: '→ средний' },
    { id: '03', text: 'Vincere — правки копирайта. Клиент ждёт. Быстрая задача, не тяни.', tag: '→ средний' },
  ]

  return <div style={{ padding: 14, paddingBottom: 84 }}>
    <div style={{ fontSize: 30, fontWeight: 700 }}>Отправлен брифинг</div>
    <div style={{ marginTop: 8, fontSize: 12, color: '#888888' }}>чт, 21 мая · 08:00</div>
    <div style={{ marginTop: 8 }}>
      {items.map((item) => <div key={item.id} style={{ border: '1px solid #E0E0E0', borderRadius: 16, padding: 12, marginBottom: 10 }}><div style={{ color: '#888888', fontSize: 24, fontWeight: 700 }}>{item.id}</div><div style={{ fontSize: 16, marginTop: 6 }}>{item.text}</div><span style={{ marginTop: 8, display: 'inline-block', background: '#111', color: '#fff', fontSize: 11, borderRadius: 20, padding: '4px 10px' }}>{item.tag}</span></div>)}
    </div>
    <div style={{ marginTop: 12, color: '#888888', fontSize: 12, textAlign: 'center' }}>вечерний итог в 21:00</div>
  </div>
}
