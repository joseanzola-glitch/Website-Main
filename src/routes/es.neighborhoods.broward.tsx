
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/broward')({
  head: () => ({
    meta: [
      {
        title: 'Vecindarios de Broward County, Florida | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore vecindarios y propiedades en Broward County, Florida. Conozca Coral Ridge, Hollywood, Hallandale Beach, Davie y otras comunidades con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Explore los Vecindarios de Broward County | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra comunidades residenciales y oportunidades inmobiliarias en Broward County, Florida.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: BrowardNeighborhoodsPage,
})

const neighborhoods = [
  {
    name: 'Coral Ridge',
    location: 'Fort Lauderdale, Florida',
    image: '/images/neighborhoods/coral-ridge.jpg',
    description:
      'Explore un vecindario residencial de Fort Lauderdale conocido por sus calles arboladas, viviendas variadas y cercanía a la costa.',
    link: '/es/neighborhoods/coral-ridge',
  },
  {
    name: 'Hollywood',
    location: 'Hollywood, Florida',
    image: '/images/neighborhoods/hollywood.jpg',
    description:
      'Descubra una ciudad con comunidades residenciales, opciones de vivienda cerca de la playa y una variedad de comercios y restaurantes.',
    link: '/es/neighborhoods/hollywood',
  },
  {
    name: 'Hallandale Beach',
    location: 'Hallandale Beach, Florida',
    image: '/images/neighborhoods/hallandale-beach.jpg',
    description:
      'Conozca una comunidad costera con condominios, casas y propiedades ubicadas cerca de playas, comercios y servicios locales.',
    link: '/es/neighborhoods/hallandale-beach',
  },
  {
    name: 'Pembroke Pines',
    location: 'Pembroke Pines, Florida',
    image: '/images/neighborhoods/pembroke-pines.jpg',
    description:
      'Explore una ciudad residencial con diferentes vecindarios, comunidades planificadas y opciones para distintos estilos de vida.',
    link: '/es/neighborhoods/pembroke-pines',
  },
  {
    name: 'Coral Springs',
    location: 'Coral Springs, Florida',
    image: '/images/neighborhoods/coral-springs.jpg',
    description:
      'Descubra vecindarios establecidos, parques, espacios verdes y una variedad de casas, townhomes y condominios.',
    link: '/es/neighborhoods/coral-springs',
  },
  {
    name: 'Pompano Beach',
    location: 'Pompano Beach, Florida',
    image: '/images/neighborhoods/pompano-beach.jpg',
    description:
      'Conozca una ciudad costera con playas, vías navegables y propiedades que incluyen condominios y viviendas frente al agua.',
    link: '/es/neighborhoods/pompano-beach',
  },
  {
    name: 'Davie',
    location: 'Davie, Florida',
    image: '/images/neighborhoods/davie.jpg',
    description:
      'Explore una comunidad con espacios verdes, tradición ecuestre, terrenos amplios y diferentes opciones residenciales.',
    link: '/es/neighborhoods/davie',
  },
]

function BrowardNeighborhoodsPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[380px] overflow-hidden md:h-[480px]">
          <img
            src="/images/neighborhoods/broward.jpg"
            alt="Vista de una comunidad residencial en Broward County, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Explore el Sur de Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Vecindarios de Broward County
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Descubra las comunidades de Broward County y explore
                diferentes estilos de vida, vecindarios y oportunidades
                inmobiliarias.
              </p>

              <Link
                to="/es/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Contactar a Jose
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              Encuentre su Comunidad
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Explore las Ciudades y Vecindarios de Broward
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Broward County ofrece una amplia variedad de comunidades,
              desde vecindarios residenciales establecidos hasta zonas
              costeras cerca del océano Atlántico. Explore cada ciudad
              para conocer sus características, tipos de propiedades
              y opciones inmobiliarias.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="group block overflow-hidden border border-gray-100 bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={neighborhood.image}
                    alt={`Vecindario de ${neighborhood.name}, Florida`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
                    {neighborhood.location}
                  </p>

                  <h3 className="font-serif text-2xl">
                    {neighborhood.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {neighborhood.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
                    Explorar Vecindario
                    <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
            Asesoría Inmobiliaria
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            ¿Está Buscando Comprar o Vender en Broward County?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Cada comunidad tiene características y oportunidades
            diferentes. Si está considerando comprar o vender una
            propiedad en Broward County, Jose Anzola puede ayudarle
            a conocer sus opciones y planificar su próximo paso.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/es/buy"
              className="inline-flex items-center justify-center gap-2 bg-gold-600 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
            >
              Comprar una Propiedad
              <ArrowRightIcon />
            </Link>

            <Link
              to="/es/sell"
              className="inline-flex items-center justify-center border border-luxury-950 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-luxury-950 transition-colors hover:bg-luxury-950 hover:text-white"
            >
              Vender mi Propiedad
            </Link>

            <Link
              to="/es/contact"
              className="inline-flex items-center justify-center border border-gray-300 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-luxury-950 transition-colors hover:border-gold-600 hover:text-gold-700"
            >
              Contactar a Jose
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/es/neighborhoods"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-800"
          >
            ← Volver a Todos los Vecindarios
          </Link>
        </div>
      </section>
    </main>
  )
}
