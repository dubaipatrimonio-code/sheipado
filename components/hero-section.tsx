'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { WhatsAppButton } from '@/components/whatsapp-button'
import Image from 'next/image'

interface TradingNotification {
  id: number
  message: string
  type: 'entry' | 'profit' | 'stats'
  timestamp: number
}

export function HeroSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [liveTime, setLiveTime] = useState('')
  const [notifications, setNotifications] = useState<TradingNotification[]>([])

  useEffect(() => {
    const now = new Date()
    now.setHours(now.getHours() + 1)
    const hours = now.getHours().toString().padStart(2, '0')
    const minutes = now.getMinutes().toString().padStart(2, '0')
    setLiveTime(`${hours}:${minutes}`)
  }, [])

  useEffect(() => {
    const messages = [
      { text: 'Renato acabou de fazer a 6ª entrada em AUD/JPY', type: 'entry' as const },
      { text: 'Renato fez mais de 96 entradas hoje', type: 'stats' as const },
      { text: 'Nova entrada: EUR/USD aguardando confirmação', type: 'entry' as const },
      { text: 'Take profit atingido em GBP/JPY • +$280', type: 'profit' as const },
      { text: 'Análise em andamento: USD/CAD', type: 'entry' as const },
      { text: '2 sinais enviados nos últimos 15 minutos', type: 'stats' as const },
      { text: 'Saída parcial em EUR/JPY • +$195', type: 'profit' as const },
      { text: 'Novo sinal compartilhado: NZD/USD', type: 'entry' as const }
    ]

    let messageIndex = 0
    let notificationId = 0

    const showNotification = () => {
      const message = messages[messageIndex]
      const newNotification: TradingNotification = {
        id: notificationId++,
        message: message.text,
        type: message.type,
        timestamp: Date.now()
      }

      setNotifications(prev => [...prev, newNotification])

      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id))
      }, 4500)

      messageIndex = (messageIndex + 1) % messages.length
    }

    const initialTimeout = setTimeout(showNotification, 3000)

    const scheduleNext = () => {
      const randomDelay = 6000 + Math.random() * 8000
      setTimeout(() => {
        showNotification()
        scheduleNext()
      }, randomDelay)
    }
    
    scheduleNext()

    return () => {
      clearTimeout(initialTimeout)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Captura realizada:', { name, phone })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <div className="fixed left-4 bottom-4 z-50 flex flex-col gap-2.5 sm:left-6 sm:bottom-6 md:left-8 md:bottom-8">
        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            className="animate-[slideInFromLeft_0.4s_ease-out_forwards] flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-black/90 px-4 py-3 backdrop-blur-lg shadow-xl shadow-emerald-500/20 max-w-xs sm:max-w-sm md:max-w-lg transition-all hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/30"
          >
            <div className="flex-shrink-0">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                notification.type === 'profit' 
                  ? 'bg-emerald-500/20' 
                  : notification.type === 'stats'
                  ? 'bg-blue-500/20'
                  : 'bg-cyan-500/20'
              }`}>
                {notification.type === 'profit' ? (
                  <svg className="h-5 w-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ) : notification.type === 'stats' ? (
                  <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                )}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white/95 leading-snug">
                {notification.message}
              </p>
              <p className="mt-0.5 text-xs font-medium text-emerald-300/70">
                Agora há pouco
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6 md:right-8 md:top-8">
        <div className="group flex items-center gap-2.5 rounded-full border-2 border-red-500/70 bg-gradient-to-r from-red-950/95 via-red-900/90 to-red-950/95 px-4 py-2 backdrop-blur-xl shadow-[0_0_30px_rgba(239,68,68,0.4)] transition-all hover:shadow-[0_0_40px_rgba(239,68,68,0.6)] sm:gap-3 sm:px-5 sm:py-2.5 md:gap-4 md:px-6 md:py-3">
          <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 rounded-full bg-red-500 shadow-lg shadow-red-500/80"></span>
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <span className="text-xs font-bold uppercase tracking-wide text-red-200/90 sm:text-sm">
              AO VIVO AGORA 
            </span>
            <span className="text-xs font-normal text-red-300/70 sm:text-sm">às</span>
            <span className="text-sm font-black text-white sm:text-base md:text-lg drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">
              {liveTime || '00:00'}
            </span>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-black via-40% to-blue-900/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-transparent" />
      
      <div className="absolute inset-0 opacity-10" 
        style={{
          backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="absolute left-1/2 top-1/4 h-[300px] w-full max-w-2xl -translate-x-1/2 bg-gradient-to-b from-emerald-500/30 via-blue-950/40 to-transparent blur-[60px] md:h-[800px] md:max-w-6xl md:blur-[120px]" />
      <div className="absolute left-1/4 top-1/2 h-[150px] w-[150px] bg-emerald-500/20 rounded-full blur-[50px] md:h-[400px] md:w-[400px] md:blur-[100px]" />
      <div className="absolute right-1/4 top-1/3 h-[120px] w-[120px] bg-blue-500/20 rounded-full blur-[50px] md:h-[300px] md:w-[300px] md:blur-[100px]" />

      <div className="absolute inset-0 opacity-10 sm:opacity-15">
        {[...Array(30)].map((_, i) => {
          const isBullish = i % 4 !== 0
          const candleHeight = 30 + Math.random() * 50
          const wickHeight = 8 + Math.random() * 15
          
          const xPosition = (i / 30) * 100
          const yPosition = 80 - (i / 30) * 60
          const randomOffset = Math.random() * 10 - 5
          
          return (
            <div
              key={i}
              className="absolute animate-[float_10s_ease-in-out_infinite]"
              style={{
                left: `${xPosition}%`,
                top: `${yPosition + randomOffset}%`,
              }}
            >
              <div 
                className={`relative ${
                  isBullish 
                    ? 'bg-emerald-500/50 border border-emerald-400/30 shadow-lg shadow-emerald-500/40' 
                    : 'bg-red-500/50 border border-red-400/30 shadow-lg shadow-red-500/40'
                }`}
                style={{
                  width: '12px',
                  height: `${candleHeight}px`,
                  borderRadius: '3px'
                }}
              >
                <div 
                  className={`absolute left-1/2 -translate-x-1/2 w-0.5 ${
                    isBullish ? 'bg-emerald-400/50' : 'bg-red-400/50'
                  }`}
                  style={{
                    height: `${wickHeight}px`,
                    bottom: '100%'
                  }}
                />
                <div 
                  className={`absolute left-1/2 -translate-x-1/2 w-0.5 ${
                    isBullish ? 'bg-emerald-400/50' : 'bg-red-400/50'
                  }`}
                  style={{
                    height: `${wickHeight}px`,
                    top: '100%'
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <svg className="absolute inset-0 h-full w-full opacity-15 sm:opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        
        <path d="M 0 300 Q 400 200 800 350 T 1600 400" stroke="url(#line-gradient)" strokeWidth="4" fill="none" />
        <path d="M 0 500 Q 300 400 700 550 T 1400 600" stroke="url(#line-gradient)" strokeWidth="3" fill="none" />
        
        <text x="20" y="310" fill="#10b981" fontSize="14" fontWeight="bold" opacity="0.7">EMA 20</text>
        <text x="20" y="510" fill="#3b82f6" fontSize="14" fontWeight="bold" opacity="0.7">EMA 50</text>
        
        <polygon points="150,450 160,430 170,450" fill="#10b981" opacity="0.6" />
        <polygon points="350,350 360,330 370,350" fill="#10b981" opacity="0.6" />
        <polygon points="550,300 560,280 570,300" fill="#10b981" opacity="0.6" />
        <polygon points="750,380 760,360 770,380" fill="#10b981" opacity="0.6" />
        <polygon points="950,320 960,300 970,320" fill="#10b981" opacity="0.6" />
        <polygon points="1150,290 1160,270 1170,290" fill="#10b981" opacity="0.6" />
      </svg>

      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {['$', '€', '¥', '₿', '$', '€', '¥', '₿', '$', '€', '¥', '₿', '$', '€', '¥'].map((symbol, i) => (
          <div
            key={i}
            className="absolute text-2xl sm:text-3xl md:text-4xl font-black animate-[float_8s_ease-in-out_infinite]"
            style={{
              left: `${(i * 6.5) % 95}%`,
              top: `${10 + (i * 13) % 80}%`,
              color: i % 4 === 0 ? '#10b981' : i % 4 === 1 ? '#3b82f6' : i % 4 === 2 ? '#fbbf24' : '#06b6d4',
              textShadow: '0 0 20px currentColor',
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8 lg:py-24 xl:py-28">
        
        <div className="w-full max-w-[280px] sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-4xl">
          <div className="flex items-center justify-center gap-2 rounded-full border border-emerald-400/50 bg-gradient-to-r from-emerald-950/60 via-emerald-900/50 to-emerald-950/60 px-4 py-2.5 backdrop-blur-md shadow-2xl shadow-emerald-500/30 sm:gap-3 sm:px-6 sm:py-3 md:gap-4 md:px-8 md:py-4 lg:px-10 lg:py-5">
            <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50"></span>
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
              <svg className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 lg:h-10 lg:w-10 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <span className="text-lg font-black text-emerald-300 drop-shadow-[0_0_30px_rgba(16,185,129,0.8)] sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-8xl animate-pulse">
                DESDE 2018
              </span>
            </div>
          </div>
        </div>

        <h1 className="mt-4 text-balance text-center text-3xl font-black leading-[0.95] tracking-tighter sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
          <span className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] sm:drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            GRUPO VIP
          </span>
          <span className="block mt-1 bg-gradient-to-r from-emerald-400 via-emerald-300 via-50% to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_60px_rgba(16,185,129,0.5)] sm:drop-shadow-[0_0_80px_rgba(16,185,129,0.5)] animate-gradient sm:mt-2">
            RENATO TRADER
          </span>
        </h1>

        <p className="mt-3 max-w-xl text-pretty text-center text-sm font-semibold leading-relaxed text-gray-200 sm:mt-4 sm:text-base md:mt-5 md:max-w-2xl md:text-lg lg:text-xl xl:text-2xl drop-shadow-lg px-4">
          Entre para o grupo exclusivo de traders que{' '}
          <span className="font-black text-emerald-300 drop-shadow-[0_0_20px_rgba(16,185,129,0.7)]">
            multiplicam seu capital
          </span>
          {' '}com sinais premium, análises ao vivo e estratégias validadas
        </p>

        <p className="mt-2 text-center text-xs font-bold text-emerald-400/80 sm:text-sm md:text-base drop-shadow-lg animate-pulse">
          🔥 Últimas vagas disponíveis • Acesso imediato
        </p>

        <div className="mt-6 w-full max-w-sm px-4 sm:mt-8 sm:max-w-md md:max-w-lg sm:px-0">
          <WhatsAppButton />
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
          <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/50 via-blue-950/40 to-emerald-950/50 px-3 py-2.5 backdrop-blur-xl shadow-2xl shadow-emerald-900/30 sm:gap-3 sm:px-4 sm:py-3 md:gap-4 md:px-5 md:py-3.5 lg:px-7 lg:py-4">
            <div className="flex -space-x-1.5 sm:-space-x-2 md:-space-x-3">
              <Image
                src="/images/design-mode/image(2).png"
                alt="Trader 1"
                width={48}
                height={48}
                className="h-7 w-7 rounded-full border-2 border-black/80 object-cover shadow-lg shadow-emerald-500/40 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12"
              />
              <Image
                src="/images/design-mode/image(2).png"
                alt="Trader 2"
                width={48}
                height={48}
                className="h-7 w-7 rounded-full border-2 border-black/80 object-cover shadow-lg shadow-emerald-500/40 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12"
              />
              <Image
                src="/images/design-mode/image(2).png"
                alt="Trader 3"
                width={48}
                height={48}
                className="h-7 w-7 rounded-full border-2 border-black/80 object-cover shadow-lg shadow-emerald-500/40 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12"
              />
              <Image
                src="/images/design-mode/image(2).png"
                alt="Trader 4"
                width={48}
                height={48}
                className="h-7 w-7 rounded-full border-2 border-black/80 object-cover shadow-lg shadow-emerald-500/40 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12"
              />
              <Image
                src="/images/design-mode/image(2).png"
                alt="Trader 5"
                width={48}
                height={48}
                className="h-7 w-7 rounded-full border-2 border-black/80 object-cover shadow-lg shadow-emerald-500/40 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12"
              />
            </div>
            <div className="text-left">
              <div className="text-xs font-black text-white sm:text-sm md:text-base lg:text-lg drop-shadow-lg">+6.127 traders</div>
              <div className="text-[9px] font-bold text-emerald-300 sm:text-[10px] md:text-xs lg:text-sm">Lucrando diariamente</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
