import { Link, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { PhoneIcon } from './Icons'
import { getLanguageInfo, pageLink } from '../lib/language'

/*
  LANGUAGE SUPPORT
  The header looks at the page address:
  - addresses that start with /es  -> Spanish menu
  - everything else                -> English menu (unchanged)
  The EN | ES button switches between the two.

  SPANISH PAGES THAT EXIST
  Only list a page here AFTER its Spanish file has been created.
  '/' is the Home page (/es). When we create the Spanish Sell page
  (es.sell.tsx), add '/sell' to this list, and so on.
  Menu links and the EN | ES button use this list so nobody lands on a page that doesn't exist.
*/
const SPANISH_PAGES = ['/']

const navLinks = [
  { en: 'Sell', es: 'Vender', to: '/sell' },
  { en: 'Buy', es: 'Comprar', to: '/buy' },
  { en: 'Listings', es: 'Propiedades', to: '/listings' },
  { en: 'Neighborhoods', es: 'Vecindarios', to: '/neighborhoods' },
  { en: 'Articles', es: 'Artículos', to: '/articles' },
  { en: 'About', es: 'Sobre Mí', to: '/about' },
]

const TEXT = {
  en: {
    schedule: 'Schedule a Call',
    callNow: 'Call Now',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  es: {
    schedule: 'Agende una Llamada',
    callNow: 'Llamar Ahora',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },
}

// Turns an English page address into its Spanish address (e.g. '/sell' -> '/es/sell')
function toSpanishAddress(path: string) {
  return path === '/' ? '/es' : '/es' + path
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Work out which language the visitor is looking at
  const { pathname } = useLocation()
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const isSpanish = cleanPath === '/es' || cleanPath.startsWith('/es/')
  const lang: 'en' | 'es' = isSpanish ? 'es' : 'en'
  const t = TEXT[lang]

  // The English version of the current page
  const englishPath = isSpanish ? cleanPath.replace(/^\/es/, '') || '/' : cleanPath

  // Where the EN and ES buttons go
  const enButtonLink = englishPath
  const esButtonLink = isSpanish
    ? cleanPath
    : SPANISH_PAGES.includes(englishPath)
      ? toSpanishAddress(englishPath)
      : '/es'

  // Where a normal menu link goes (Spanish page if it exists, otherwise the English page)
  const localLink = (path: string) =>
    isSpanish && SPANISH_PAGES.includes(path) ? toSpanishAddress(path) : path

  const homeLink = isSpanish ? '/es' : '/'

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-luxury-950/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to={homeLink} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-luxury-950 font-serif font-bold text-sm">
              JA
            </div>
            <div className="hidden sm:block">
              <div className="text-luxury-950 font-semibold text-sm tracking-wide">Jose Anzola</div>
              <div className="text-gold-600 text-xs tracking-widest uppercase">Compass</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm text-luxury-600 font-medium">
            {navLinks.map((link) => {
              const target = localLink(link.to)
              return (
                <Link
                  key={link.to}
                  to={target}
                  className="hover:text-gold-600 transition"
                  activeProps={{ className: 'text-gold-600' }}
                  activeOptions={{ exact: target === '/' || target === '/es' }}
                >
                  {link[lang]}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            {/* EN | ES language button */}
            <div className="flex items-center text-xs font-semibold tracking-wider">
              <Link
                to={enButtonLink}
                aria-label="English"
                className={lang === 'en' ? 'text-gold-600' : 'text-luxury-400 hover:text-gold-600 transition'}
              >
                EN
              </Link>
              <span className="mx-1.5 text-luxury-950/20">|</span>
              <Link
                to={esButtonLink}
                aria-label="Español"
                className={lang === 'es' ? 'text-gold-600' : 'text-luxury-400 hover:text-gold-600 transition'}
              >
                ES
              </Link>
            </div>

            <a
              href="tel:+13059045613"
              className="hidden xl:inline-flex items-center gap-2 text-luxury-600 hover:text-gold-600 transition text-sm font-medium"
              aria-label={t.callNow}
            >
              <PhoneIcon className="w-4 h-4" />
              (305) 904-5613
            </a>
            <a
              href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold hidden sm:inline-block px-5 py-2.5 rounded-lg text-sm"
            >
              {t.schedule}
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden text-luxury-950/80 hover:text-luxury-950 cursor-pointer"
              aria-label={t.openMenu}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-ivory-100 border-l border-luxury-950/10 p-8 flex flex-col">
            <button
              onClick={() => setMenuOpen(false)}
              className="self-end text-luxury-950/60 hover:text-luxury-950 mb-10 cursor-pointer"
              aria-label={t.closeMenu}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={localLink(link.to)}
                  onClick={() => setMenuOpen(false)}
                  className="text-luxury-950/80 hover:text-gold-600 text-lg font-medium tracking-wide transition"
                >
                  {link[lang]}
                </Link>
              ))}
              <a
                href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold hidden sm:inline-block px-5 py-2.5 rounded-lg text-sm"
              >
                {t.schedule}
              </a>
              <a
                href="tel:+13059045613"
                onClick={() => setMenuOpen(false)}
                className="btn-gold-outline text-center px-6 py-3 rounded-lg"
              >
                {t.callNow}
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
