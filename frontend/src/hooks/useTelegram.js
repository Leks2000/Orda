import { useEffect, useMemo } from 'react'

export default function useTelegram() {
  const tg = useMemo(() => window?.Telegram?.WebApp, [])

  useEffect(() => {
    if (!tg) return
    tg.ready()
    tg.expand()
    tg.setHeaderColor('#FFFFFF')
    tg.setBackgroundColor('#FFFFFF')
  }, [tg])

  return {
    tg,
    initData: tg?.initData || '',
    unsafeUser: tg?.initDataUnsafe?.user || null,
  }
}
