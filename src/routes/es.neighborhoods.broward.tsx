import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/broward')({
  head: () => ({
    meta: [
      {
        title: 'Vecindarios de Broward County | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore vecindarios de Broward County, Florida, incluyendo Coral Ridge, Hollywood, Hallandale Beach, Pembroke Pines, Coral Springs, Pompano Beach y Davie.',
      },
      {
        property: 'og:title',
        content: 'Guía de Vecindarios de Broward County | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra comunidades costeras, vecindarios residenciales y oportunidades inmobiliarias en Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: BrowardNeighborhoodsPage,
})

const neighborhoods = [
  {
    name: 'Coral Ridge',
    location: 'Fort Lauderdale',
    description:
      'Una comunidad residencial reconocida por sus casas atractivas, canales, acceso a vías navegables y cercanía a las playas y al centro de Fort Lauderdale.',
    image: '/images/neighborhoods/coral-ridge.jpg',
    imageAlt: 'Casas y vegetación tropical en Coral Ridge',
    link: '/neighborhoods/coral-ridge',
  },
  {
    name: 'Hollywood',
    location: 'Hollywood, Florida',
    description:
      'Una ciudad costera que combina vecindarios residenciales, playas, restaurantes y el popular paseo marítimo de Hollywood Beach.',
    image: '/images/neighborhoods/hollywood.jpg',
    imageAlt: 'Zona costera y edificios de Hollywood, Florida',
    link: '/neighborhoods/hollywood',
  },
  {
    name: 'Hallandale Beach',
    location: 'Hallandale Beach',
    description:
      'Una comunidad junto al mar con condominios, propiedades residenciales, restaurantes y acceso conveniente a playas y centros comerciales.',
    image: '/images/neighborhoods/hallandale-beach.jpg',
    imageAlt: 'Edificios residenciales cerca del agua en Hallandale Beach',
    link: '/neighborhoods/hallandale-beach',
  },
  {
    name: 'Pembroke Pines',
    location: 'Pembroke Pines',
    description:
      'Una ciudad conocida por sus comunidades planificadas, parques, escuelas, centros comerciales y variedad de opciones para familias.',
    image: '/images/neighborhoods/pembroke-pines.jpg',
    imageAlt: 'Comunidad residencial y áreas verdes en Pembroke Pines',
    link: '/neighborhoods/pembroke-pines',
  },
  {
    name: 'Coral Springs',
    location: 'Coral Springs',
    description:
      'Una comunidad residencial con parques, espacios recreativos, vecindarios bien establecidos y una variedad de estilos de vivienda.',
    image: '/images/neighborhoods/coral-springs.jpg',
    imageAlt: 'Casas y paisajes residenciales en Coral Springs',
    link: '/neighborhoods/coral-springs',
  },
  {
    name: 'Pompano Beach',
    location: 'Pompano Beach',
    description:
      'Una ciudad costera con playas, puertos deportivos, restaurantes y una combinación de condominios, casas y propiedades frente al agua.',
    image: '/images/neighborhoods/pompano-beach.jpg',
    imageAlt: 'Playa y edificios residenciales en Pompano Beach',
    link: '/neighborhoods/pompano-beach',
  },
  {
    name: 'Davie',
    location: 'Davie',
    description:
      'Una comunidad con un ambiente distintivo, espacios abiertos, zonas ecuestres, parques y vecindarios residenciales con diferentes estilos de vivienda.',
    image: '/images/neighborhoods/davie.jpg',
    imageAlt: 'Paisaje verde y casas en Davie, Florida',
    link: '/neighborhoods/davie',
  },
]

function BrowardNeighborhoodsPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="bg-ivory-50 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
            Guía de Vecindarios de Broward County
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Explore las Comunidades de Broward
          </h1>

          <div className="mx-auto my-8 h-px w-20 bg-gold-600" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            Desde comunidades costeras hasta vecindarios residenciales
            rodeados de parques y espacios verdes, Broward County ofrece
            diferentes estilos de vida y opciones inmobiliarias. Explore
            nuestras guías para conocer mejor cada comunidad.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link
            to="/es/neighborhoods"
            className="text-sm font-semibold text-gold-700 transition-colors hover:text-gold-800"
          >
            ← Todos los Condados
          </Link>

          <Link
            to="/es/neighborhoods/miami-dade"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 transition-colors hover:text-gold-800"
          >
            Explorar Miami-Dade County
            <ArrowRightIcon />
          </Link>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              7 Vecindarios para Descubrir
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Encuentre su Lugar en Broward
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="group overflow-hidden rounded-sm border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={neighborhood.image}
                    alt={neighborhood.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
                    {neighborhood.location}
                  </p>

                  <h3 className="mb-3 font-serif text-2xl">
                    {neighborhood.name}
                  </h3>

                  <p className="mb-5 text-sm leading-7 text-gray-600">
                    {neighborhood.description}
                  </p>

                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                    Explorar Vecindario
                    <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-luxury-950 px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            Orientación Inmobiliaria Local
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            ¿Está Listo para Comprar o Vender en Broward?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/70">
            Conozca el mercado local y reciba orientación personalizada para
            tomar decisiones inmobiliarias con confianza.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/es/buy"
              className="inline-flex items-center justify-center border border-gold-500 bg-gold-600 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
            >
              Comprar una Propiedad
            </Link>

            <Link
              to="/es/sell"
              className="inline-flex items-center justify-center border border-white/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Vender una Propiedad
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
