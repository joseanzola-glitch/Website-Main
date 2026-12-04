import { Link } from '@tanstack/react-router'
import { ArrowRightIcon, PhoneIcon, CalendarIcon, HomeIcon } from './Icons'

/*
  LANGUAGE SUPPORT
  CTABanner, StatsBar and TrustStrip now accept an optional "lang" setting.
  - No setting (or lang="en")  -> English, exactly as before
  - lang="es"                  -> Spanish

  The English pages don't need any change.
*/
type Lang = 'en' | 'es'

/*
  SPANISH PAGE LINKS
  The Spanish Sell and Contact pages don't exist yet, so for now the
  Spanish banner points to the English pages. When they are created,
  change these two lines to '/es/sell' and '/es/contact'.
*/
const SPANISH_LINKS = {
  sell: '/sell',
  contact: '/contact',
}

const TEXT = {
  en: {
    cta: {
      title: 'Ready to make your next move?',
      description: 'Whether buying, selling, or investing — the first step starts with a conversation.',
      sell: 'Sell a Home',
      book: 'Book Appointment',
    },
    stats: [
      { value: '20 Under 40', label: 'Recognition' },
      { value: '$100M+', label: 'In Sales Volume' },
      { value: '240+', label: 'Clients Served' },
      { value: '5.0', label: 'Google Rating' },
    ],
    trust: [
      'Compass',
      'Licensed Realtor',
      '20 Under 40 Honoree',
      'Real Estate Investor',
      'Equal Housing',
    ],
  },
  es: {
    cta: {
      title: '¿Listo para dar el siguiente paso?',
      description: 'Ya sea que compre, venda o invierta, el primer paso es una conversación.',
      sell: 'Vender mi Casa',
      book: 'Agendar una Cita',
    },
    stats: [
      { value: '20 Under 40', label: 'Reconocimiento' },
      { value: '$100M+', label: 'En Volumen de Ventas' },
      { value: '240+', label: 'Clientes Atendidos' },
      { value: '5.0', label: 'Calificación en Google' },
    ],
    trust: [
      'Compass',
      'Realtor Licenciado',
      'Galardonado 20 Under 40',
      'Inversionista Inmobiliario',
      'Igualdad en la Vivienda',
    ],
  },
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = true,
  center = true,
}: {
  eyebrow?: string
  title: string
  description?: string
  dark?: boolean
  center?: boolean
}) {
  return (
    <div className={center ? 'text-center' : ''}>
      {eyebrow && (
        <div className="text-gold-500 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
          {eyebrow}
        </div>
      )}
      <div className={`gold-divider mb-6 ${center ? 'mx-auto' : ''}`} />
      <h2 className={`font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight ${dark ? 'text-luxury-950' : 'text-luxury-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg max-w-2xl ${center ? 'mx-auto' : ''} font-light ${dark ? 'text-luxury-500' : 'text-luxury-500'}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export function CTABanner({ lang = 'en' }: { lang?: Lang }) {
  const t = TEXT[lang].cta
  const sellLink = lang === 'es' ? SPANISH_LINKS.sell : '/sell'
  const contactLink = lang === 'es' ? SPANISH_LINKS.contact : '/contact'

  return (
    <section className="relative py-20 px-6 overflow-hidden bg-white">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(212,168,67,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(212,168,67,0.15) 0%, transparent 55%)',
        }}
      />
      <div className="relative max-w-5xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-luxury-950 mb-6">
          {t.title}
        </h2>
        <p className="text-luxury-600 text-lg mb-10 max-w-xl mx-auto font-light">
          {t.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={sellLink} className="btn-gold px-8 py-4 rounded-lg text-base tracking-wide inline-flex items-center justify-center gap-2">
            <HomeIcon className="w-5 h-5" />
            {t.sell}
          </Link>
          <Link to={contactLink} className="btn-gold-outline px-8 py-4 rounded-lg text-base tracking-wide inline-flex items-center justify-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            {t.book}
          </Link>
        </div>
      </div>
    </section>
  )
}

export function StatsBar({ lang = 'en' }: { lang?: Lang }) {
  const stats = TEXT[lang].stats
  return (
    <section className="border-y border-luxury-950/10 bg-ivory-100">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="text-gradient-gold text-3xl md:text-4xl font-serif font-bold mb-2">{stat.value}</div>
            <div className="text-luxury-500 text-xs font-medium uppercase tracking-[0.15em]">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function TrustStrip({ lang = 'en' }: { lang?: Lang }) {
  const [compass, licensed, honoree, investor, housing] = TEXT[lang].trust
  return (
    <div className="border-t border-luxury-950/10 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-luxury-400 text-xs tracking-widest uppercase font-medium">
        <span>{compass}</span>
        <span className="text-gold-500/40">•</span>
        <span>{licensed}</span>
        <span className="text-gold-500/40">•</span>
        <span>{honoree}</span>
        <span className="text-gold-500/40">•</span>
        <span>{investor}</span>
        <span className="text-gold-500/40">•</span>
        <span>{housing}</span>
      </div>
    </div>
  )
}

export function FeatureTile({
  icon,
  title,
  description,
  href,
  cta,
}: {
  icon: React.ReactNode
  title: string
  description: string
  href?: string
  cta?: string
}) {
  return (
    <div className="luxury-card rounded-2xl p-7 group">
      <div className="w-12 h-12 rounded-xl bg-gold-400/10 flex items-center justify-center text-gold-600 mb-5 group-hover:bg-gold-400/20 transition-colors">
        {icon}
      </div>
      <h3 className="font-serif text-xl font-bold text-luxury-950 mb-3">{title}</h3>
      <p className="text-luxury-500 leading-relaxed mb-5 text-sm">{description}</p>
      {href && cta && (
        <a href={href} className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm hover:text-gold-600 transition">
          {cta}
          <ArrowRightIcon className="w-4 h-4" />
        </a>
      )}
    </div>
  )
}
