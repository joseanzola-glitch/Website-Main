
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/broward')({
  component: BrowardNeighborhoods,
  head: () => ({
    meta: [
      {
        title: 'Vecindarios y Bienes Raíces en Broward County | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore vecindarios de Broward County y descubra Coral Ridge, Hollywood, Hallandale Beach, Pembroke Pines, Coral Springs, Pompano Beach y Davie con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vecindarios de Broward County | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra siete comunidades de Broward County y explore oportunidades inmobiliarias con Jose Anzola de Compass.',
      },
    ],
  }),
})

const neighborhoods = [
  {
    name: 'Coral Ridge',
    location: 'Fort Lauderdale, Florida',
    description:
      'Descubra una comunidad residencial establecida, conocida por sus casas frente al agua, calles arboladas y fácil acceso a las playas, tiendas y restaurantes de Fort Lauderdale.',
    image: '/images/neighborhoods/coral-ridge.jpg',
    link: '/es/neighborhoods/coral-ridge',
  },
  {
    name: 'Hollywood',
    location: 'Hollywood, Florida',
    description:
      'Explore una comunidad costera diversa con hermosos vecindarios residenciales, propiedades frente al agua, el famoso Hollywood Beach Broadwalk y un estilo de vida dinámico.',
    image: '/images/neighborhoods/hollywood.jpg',
    link: '/es/neighborhoods/hollywood',
  },
  {
    name: 'Hallandale Beach',
    location: 'Hallandale Beach, Florida',
    description:
      'Disfrute de un estilo de vida costero con condominios frente al agua, comunidades residenciales, playas cercanas, tiendas, restaurantes y fácil acceso al sur de Florida.',
    image: '/images/neighborhoods/hallandale-beach.jpg',
    link: '/es/neighborhoods/hallandale-beach',
  },
  {
    name: 'Pembroke Pines',
    location: 'Pembroke Pines, Florida',
    description:
      'Explora comunidades residenciales establecidas, casas unifamiliares, parques, tiendas y una variedad de vecindarios que ofrecen un estilo de vida suburbano en el sur de Florida.',
    image: '/images/neighborhoods/pembroke-pines.jpg',
    link: '/es/neighborhoods/pembroke-pines',
  },
  {
    name: 'Coral Springs',
    location: 'Coral Springs, Florida',
    description:
      'Descubra una ciudad residencial establecida con hermosas casas, calles ajardinadas, parques, espacios recreativos y un ambiente comunitario acogedor.',
    image: '/images/neighborhoods/coral-springs.jpg',
    link: '/es/neighborhoods/coral-springs',
  },
  {
    name: 'Pompano Beach',
    location: 'Pompano Beach, Florida',
    description:
      'Disfrute de la vida costera, residencias frente al agua, oportunidades para navegar, hermosas playas y una creciente oferta de restaurantes y entretenimiento.',
    image: '/images/neighborhoods/pompano-beach.jpg',
    link: '/es/neighborhoods/pompano-beach',
  },
  {
    name: 'Davie',
    location: 'Davie, Florida',
    description:
      'Conozca una comunidad distintiva del sur de Florida con propiedades espaciosas, tradición ecuestre, áreas verdes y una combinación de características suburbanas y rurales.',
    image: '/images/neighborhoods/davie.jpg',
    link: '/es/neighborhoods/davie',
  },
]

function BrowardNeighborhoods() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Introducción */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Explore el Sur de Florida
          </div>

          <div className="gold-divider mx-auto mb-6" />

          <h1 className="mb-6 font-serif text-4xl font-bold md:text-6xl">
            Explore Broward County
            <span className="mt-2 block text-gradient-gold">
              Vecindarios
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-luxury-600">
            Desde casas frente al agua y comunidades costeras hasta
            vecindarios residenciales establecidos y propiedades
            suburbanas espaciosas, Broward County ofrece una variedad
            de estilos de vida y oportunidades inmobiliarias.
            Descubra las comunidades que hacen de Broward un
            maravilloso lugar para vivir.
          </p>
        </div>
      </section>

      {/* Selector de condado */}
      <section className="px-6 pb-12">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-luxury-500">
            Explore Vecindarios por Condado
          </p>

          <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
            <Link
              to="/es/neighborhoods/miami-dade"
              className="rounded-lg border border-gold-600 bg-white px-3 py-4 text-center font-semibold text-gold-600 transition-colors hover:bg-gold-50"
            >
              Miami-Dade County
              <ArrowRightIcon className="ml-2 inline h-4 w-4" />
            </Link>

            <div className="rounded-lg bg-gold-600 px-3 py-4 text-center font-semibold text-white shadow-md">
              Broward County
            </div>
          </div>
        </div>
      </section>

      {/* Tarjetas de vecindarios */}
      <section className="ivory-bg px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-5 font-serif text-3xl font-bold md:text-4xl">
              Descubra las Comunidades de Broward
            </h2>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-luxury-600">
              Explore siete comunidades distintivas de Broward County,
              cada una con su propio carácter residencial, estilo de vida
              y oportunidades inmobiliarias.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-luxury-100">
                  <img
                    src={neighborhood.image}
                    alt={`${neighborhood.name}, vecindario en Broward County, Florida`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/80">
                      {neighborhood.location}
                    </p>

                    <h3 className="font-serif text-3xl font-bold md:text-4xl">
                      {neighborhood.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <p className="mb-5 leading-relaxed text-luxury-600">
                    {neighborhood.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm font-semibold text-gold-600">
                    Explorar Vecindario
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Directorio inmobiliario */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-5 text-center font-serif text-3xl font-bold md:text-4xl">
            Directorio Inmobiliario de Broward County
          </h2>

          <p className="mx-auto mb-10 max-w-3xl text-center text-lg text-luxury-600">
            Conozca más sobre los mercados inmobiliarios locales
            y las oportunidades para comprar o vender una propiedad
            en estas comunidades de Broward County.
          </p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="py-2 font-semibold text-gold-600 hover:underline"
              >
                Bienes Raíces en {neighborhood.name} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Llamada a la acción para vendedores */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="gold-divider mx-auto mb-6" />

          <h2 className="mb-6 font-serif text-3xl font-bold md:text-5xl">
            ¿Está Pensando en Vender su Propiedad en Broward County?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-luxury-600">
            Cada comunidad de Broward tiene sus propias características
            inmobiliarias, expectativas de los compradores y oportunidades
            de mercado. Comprender el mercado local es una parte importante
            de preparar su propiedad para la venta.
          </p>

          <p className="mb-10 text-lg leading-relaxed text-luxury-600">
            Jose Anzola de Compass ayuda a los propietarios a evaluar
            el posible valor de mercado de sus propiedades, comprender
            la competencia local y desarrollar una estrategia de venta
            personalizada.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/es/contact"
              className="btn-gold rounded-lg px-8 py-4 text-base"
            >
              Conozca el Valor de su Propiedad
              <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Link>

            <Link
              to="/es/contact"
              className="btn-gold-outline rounded-lg px-8 py-4 text-base"
            >
              Hable con Jose sobre Vender
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
