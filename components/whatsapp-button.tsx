'use client'

import { Button } from '@/components/ui/button'

export function WhatsAppButton() {
  const handleClick = () => {
    window.open('https://chat.whatsapp.com/CyEm9CpRwoy9seLyOVSBMF', '_blank')
  }

  return (
    <div className="relative w-full group">
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500/70 via-green-400/70 to-emerald-500/70 blur-3xl animate-pulse opacity-80 group-hover:opacity-100 transition-opacity sm:-inset-2 sm:blur-[50px]" />
      <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-emerald-400/50 via-green-300/50 to-emerald-400/50 blur-[40px] animate-pulse sm:-inset-3 sm:blur-[60px]" style={{ animationDelay: '0.5s' }} />
      
      <Button
        size="lg"
        onClick={handleClick}
        className="relative h-20 w-full overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 text-lg font-black uppercase tracking-wider text-white shadow-2xl shadow-emerald-500/70 transition-all hover:scale-[1.05] hover:from-emerald-500 hover:via-green-400 hover:to-emerald-500 hover:shadow-emerald-500/90 active:scale-[0.98] sm:h-24 sm:text-xl md:h-28 md:text-2xl border-2 border-emerald-400/50"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        
        <div className="absolute -inset-6 opacity-80 sm:-inset-8">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-gradient-to-br from-yellow-300 to-emerald-300 blur-sm shadow-lg shadow-emerald-400/60 sm:h-3 sm:w-3"
              style={{
                animation: `orbit ${3 + i * 0.3}s linear infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
        
        <span className="relative flex items-center justify-center gap-2 sm:gap-3 drop-shadow-2xl">
          <svg className="h-7 w-7 sm:h-9 sm:w-9 md:h-11 md:w-11 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          <span className="text-shadow-lg">ENTRAR NO GRUPO VIP</span>
        </span>
      </Button>

      <div className="absolute -bottom-6 left-1/2 h-16 w-5/6 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent blur-3xl sm:-bottom-8 sm:h-20 sm:blur-[50px]" />
    </div>
  )
}
