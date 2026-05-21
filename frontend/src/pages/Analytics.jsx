import { Bar, BarChart, ResponsiveContainer, XAxis } from 'recharts'

const data = [
  { day: 'пн', value: 2 },
  { day: 'вт', value: 4 },
  { day: 'ср', value: 5 },
  { day: 'чт', value: 3 },
  { day: 'пт', value: 6 },
  { day: 'сб', value: 4 },
  { day: 'вс', value: 2 },
]

export default function Analytics() {
  return (
    <div className='p-3'>
      <header className='mb-3 flex items-center justify-between'>
        <h1 className='text-[14px] font-semibold'>Статистика</h1>
        <span className='text-[11px] text-[#888]'>май 2026</span>
      </header>
      <div className='mb-3 grid grid-cols-2 gap-2'>
        <div className='rounded-xl border border-[#111] px-[14px] py-3'><div className='text-[20px] font-semibold'>12</div><div className='text-[11px] text-[#888]'>задач открыто</div></div>
        <div className='rounded-xl border border-[#111] px-[14px] py-3'><div className='text-[20px] font-semibold'>7</div><div className='text-[11px] text-[#888]'>streak дней</div></div>
      </div>
      <h3 className='mb-2 text-[12px] font-semibold'>АКТИВНОСТЬ ЗА НЕДЕЛЮ</h3>
      <div className='mb-3 rounded-xl border border-[#111] px-[14px] py-3'>
        <div className='h-28'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={data}><XAxis dataKey='day' tick={{ fontSize: 10 }} axisLine={false} tickLine={false} /><Bar dataKey='value' fill='#111111' radius={[2,2,0,0]} /></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <h3 className='mb-2 text-[12px] font-semibold'>УЗКОЕ МЕСТО</h3>
      <div className='rounded-xl border border-[#111] px-[14px] py-3 text-[13px]'>Keira стоит 18 дней. 0 задач закрыто за последние 3 недели.</div>
    </div>
  )
}
