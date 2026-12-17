
import { useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { ChatIcon } from './Icons'

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isSpanish = pathname === '/es' || pathname.startsWith('/es/')

  const text = isSpanish
    ? {
        open: 'Abrir chat',
        close: 'Cerrar chat',
        title: 'Chatea con Jose',
        status: 'Generalmente responde en minutos',
        greeting: '¡Hola! Soy Jose. ¿Cómo puedo ayudarte hoy?',
        sell: 'Estoy pensando en vender',
        buy: 'Estoy buscando comprar',
        consultation: 'Agendar una consulta',
        call: 'Llamarme directamente',
        powered: 'Desarrollado por Compass · Integración de chat en vivo próximamente',
      }
    : {
        open: 'Open chat',
        close: 'Close chat',
        title: 'Chat with Jose',
        status: 'Usually replies within minutes',
        greeting: "Hi! I'm Jose. How can I help you today?",
        sell: "I'm thinking about selling",
        buy: "I'm looking to buy",
        consultation: 'Schedule a consultation',
        call: 'Call me directly',
        powered: 'Powered by Compass · Live chat integration placeholder',
      }

  const sellLink = isSpanish ? '/es/sell' : '/sell'
  const buyLink = isSpanish ? '/es/buy' : '/buy'
  const contactLink = isSpanish ? '/es/contact' : '/contact'

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-luxury-950 flex items-center justify-center shadow-xl hover:shadow-gold-400/30 hover:scale-105 transition-all"
        aria-label={open ? text.close : text.open}
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <ChatIcon className="w-6 h-6" />
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-80 max-w-[calc(100vw-3rem)] bg-ivory-100 border border-gold-400/20 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-gold-500/20 to-gold-400/10 px-5 py-4 border-b border-luxury-950/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-luxury-950 font-serif font-bold text-sm">
                JA
              </div>
              <div>
                <div className="text-luxury-950 font-semibold text-sm">
                  {text.title}
                </div>
                <div className="text-gold-600 text-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  {text.status}
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="bg-luxury-950/5 border border-luxury-950/10 rounded-xl p-3 text-sm text-luxury-700">
              {text.greeting}
            </div>

            <div className="grid grid-cols-1 gap-2">
              <a
                href={sellLink}
                className="text-left bg-gold-400/10 border border-gold-400/20 hover:bg-gold-400/20 text-luxury-950 rounded-lg px-4 py-3 text-sm transition"
              >
                {text.sell}
              </a>

              <a
                href={buyLink}
                className="text-left bg-luxury-950/5 border border-luxury-950/10 hover:bg-luxury-950/10 text-luxury-950 rounded-lg px-4 py-3 text-sm transition"
              >
                {text.buy}
              </a>

              <a
                href={contactLink}
                className="text-left bg-luxury-950/5 border border-luxury-950/10 hover:bg-luxury-950/10 text-luxury-950 rounded-lg px-4 py-3 text-sm transition"
              >
                {text.consultation}
              </a>

              <a
                href="tel:+13059045613"
                className="text-left bg-luxury-950/5 border border-luxury-950/10 hover:bg-luxury-950/10 text-luxury-950 rounded-lg px-4 py-3 text-sm transition"
              >
                {text.call}
              </a>
            </div>
          </div>

          <div className="px-5 pb-5">
            <p className="text-luxury-400 text-xs text-center">
              {text.powered}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
