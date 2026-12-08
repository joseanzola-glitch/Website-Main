import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from './Icons'
import { getBrowardNeighborhood } from '../lib/broward'
import { pageLink } from '../lib/language'
import type { Lang } from '../lib/language'

/*
  One shared layout for every Broward neighborhood page.
  The words for each neighborhood come from src/lib/broward.ts
  The labels used on every page (buttons, headings) are below.
*/
const TEXT = {
  en: {
    back: '← All Neighborhoods',
    discover: 'Discover the Neighborhood',
    welcome: (n: string) => `Welcome to ${n}`,
    highlightsEyebrow: 'Neighborhood Highlights',
    highlightsTitle: (n: string) => `What Makes ${n} Distinctive?`,
    forHomeowners: 'For Homeowners',
    sellTitle: (n: string) => `Selling a Home in ${n}`,
    valuation: 'Request a Home Valuation',
    forBuyers: 'For Home Buyers',
    buyTitle: (n: string) => `Buying a Home in ${n}`,
    ask: (n: string) => `Ask Jose About ${n}`,
    connect: "Let's Connect",
    closingTitle: (n: string) => `Explore Real Estate Opportunities in ${n}`,
    closingBody: (n: string) =>
      `Whether you're preparing to sell your home or exploring properties in ${n}, connect with Jose to discuss your real estate goals.`,
    contact: 'Contact Jose',
    alt: (n: string, city: string) => `${n} neighborhood in ${city}`,
  },
  es: {
    back: '← Todos los Vecindarios',
    discover: 'Descubra el Vecindario',
    welcome: (n: string) => `Bienvenido a ${n}`,
    highlightsEyebrow: 'Aspectos Destacados del Vecindario',
    highlightsTitle: (n: string) => `¿Qué Hace Distinto a ${n}?`,
    forHomeowners: 'Para Propietarios',
    sellTitle: (n: string) => `Vender una Casa en ${n}`,
    valuation: 'Solicite una Valoración de su Casa',
    forBuyers: 'Para Compradores',
    buyTitle: (n: string) => `Comprar una Casa en ${n}`,
    ask: (n: string) => `Pregunte a Jose sobre ${n}`,
    connect: 'Conectemos',
    closingTitle: (n: string) => `Explore las Oportunidades Inmobiliarias en ${n}`,
    closingBody: (n: string) =>
      `Ya sea que se prepare para vender su casa o explore propiedades en ${n}, comuníquese con Jose para hablar de sus metas inmobiliarias.`,
    contact: 'Contacte a Jose',
    alt: (n: string, city: string) => `Vecindario ${n} en ${city}`,
  },
}

export function NeighborhoodPage({ slug, lang }: { slug: string; lang: Lang }) {
  const n = getBrowardNeighborhood(slug)
  if (!n) return null

  const c = n[lang]
  const t = TEXT[lang]
  const name = n.name
  const contactLink = pageLink('/contact', lang)

  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src={n.image}
          alt={t.alt(name, n.city)}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 md:pb-20 text-white">
          <Link
            to={pageLink('/neighborhoods', lang)}
            className="inline-block text-sm text-white/80 hover:text-white mb-6"
          >
            {t.back}
          </Link>

          <p className="text-xs uppercase tracking-[0.25em] text-white/80 mb-4">
            {n.city}
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            {name}
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            {c.hero}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            {t.discover}
          </p>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8">
            {t.welcome(name)}
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            {c.intro[0]}
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            {c.intro[1]}
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="ivory-bg py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              {t.highlightsEyebrow}
            </p>

            <h2 className="font-serif text-3xl md:text-5xl font-bold">
              {t.highlightsTitle(name)}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {c.highlights.map((h, i) => (
              <div key={h.title} className="bg-white rounded-2xl p-8">
                <div className="text-gold-600 text-3xl mb-5">{`0${i + 1}`}</div>

                <h3 className="font-serif text-2xl font-bold mb-4">
                  {h.title}
                </h3>

                <p className="text-luxury-600 leading-relaxed">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyers and Sellers */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              {t.forHomeowners}
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              {t.sellTitle(name)}
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              {c.sell[0]}
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              {c.sell[1]}
            </p>

            <Link
              to="/seller-valuation"
              className="btn-gold inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              {t.valuation}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              {t.forBuyers}
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              {t.buyTitle(name)}
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              {c.buy[0]}
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              {c.buy[1]}
            </p>

            <Link
              to={contactLink}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              {t.ask(name)}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-luxury-950 text-white py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            {t.connect}
          </p>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            {t.closingTitle(name)}
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            {t.closingBody(name)}
          </p>

          <Link
            to={contactLink}
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-lg"
          >
            {t.contact}
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
