
import { Link, useLocation } from '@tanstack/react-router'

export function MobileActionBar() {
  const { pathname } = useLocation()
  const isSpanish = pathname === '/es' || pathname.startsWith('/es/')

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3 gap-2 p-2">
        <a
          href="tel:+13059045613"
          className="block rounded-lg border border-gray-300 text-luxury-600 text-sm font-semibold py-3 text-center"
        >
          {isSpanish ? 'Llamar' : 'Call'}
        </a>

        <a
          href="sms:+13059045613"
          className="block rounded-lg border border-gray-300 text-luxury-600 text-sm font-semibold py-3 text-center"
        >
          {isSpanish ? 'Mensaje' : 'Text'}
        </a>

        <Link
          to={isSpanish ? '/es/seller-valuation' : '/seller-valuation'}
          className="btn-gold block rounded-lg text-sm font-semibold py-3 text-center"
        >
          {isSpanish ? 'Valor de mi Propiedad' : 'Home Value'}
        </Link>
      </div>
    </div>
  )
}
