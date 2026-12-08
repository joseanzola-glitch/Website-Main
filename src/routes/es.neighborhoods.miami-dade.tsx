import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/miami-dade')({
  head: () => ({
    meta: [
      {
        title: 'Vecindarios de Miami-Dade | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore vecindarios de Miami-Dade, Florida, incluyendo Coral Gables, Miami Shores, Aventura, Doral y más. Descubra comunidades y oportunidades inmobiliarias con Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Guía de Vecindarios de Miami-Dade | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Conozca las comunidades y los vecindarios de Miami-Dade County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: MiamiDadeNeighborhoodsPage,
})

const neighborhoods = [
  {
    name: 'Shenandoah',
    description:
      'Un vecindario residencial con encanto, conocido por sus casas tradicionales, calles arboladas y ubicación conveniente cerca de Coral Gables y el centro de Miami.',
    image: '/images/neighborhoods/shenandoah.jpg',
    imageAlt: 'Casas y calles arboladas en Shenandoah',
    link: '/es/shenandoah',
  },
  {
    name: 'The Roads',
    description:
      'Una comunidad residencial tranquila con calles arboladas, arquitectura variada y fácil acceso a Brickell, Downtown Miami y Coconut Grove.',
    image: '/images/neighborhoods/the-roads.jpg',
    imageAlt: 'Residencias en el vecindario The Roads',
    link: '/es/the-roads',
  },
  {
    name: 'Silver Bluff',
    description:
      'Un vecindario establecido con una combinación de casas unifamiliares, calles residenciales y una ubicación central cerca de Coconut Grove y Coral Gables.',
    image: '/images/neighborhoods/silver-bluff.jpg',
    imageAlt: 'Casas residenciales en Silver Bluff',
    link: '/es/silver-bluff',
  },
  {
    name: 'Coral Gables',
    description:
      'Conocida por su arquitectura mediterránea, calles hermosas, espacios verdes y una atractiva combinación de residencias, tiendas y restaurantes.',
    image: '/images/neighborhoods/coral-gables.jpg',
    imageAlt: 'Arquitectura y vegetación tropical en Coral Gables',
    link: '/es/coral-gables',
  },
  {
    name: 'Doral',
    description:
      'Una ciudad dinámica con comunidades planificadas, campos de golf, centros comerciales y una amplia variedad de opciones residenciales.',
    image: '/images/neighborhoods/doral.jpg',
    imageAlt: 'Comunidad residencial en Doral',
    link: '/es/doral',
  },
  {
    name: 'Buena Vista',
    description:
      'Una zona residencial con carácter histórico, casas con personalidad y una ubicación cercana al Design District, Midtown y otras áreas de Miami.',
    image: '/images/neighborhoods/buena-vista.jpg',
    imageAlt: 'Casas y vegetación en Buena Vista',
    link: '/es/buena-vista',
  },
  {
    name: 'Edgewater',
    description:
      'Una comunidad urbana frente a la bahía, conocida por sus condominios, vistas al agua, parques y cercanía a Downtown y Midtown Miami.',
    image: '/images/neighborhoods/edgewater.jpg',
    imageAlt: 'Edificios residenciales junto a la bahía en Edgewater',
    link: '/es/edgewater',
  },
  {
    name: 'Miami Shores',
    description:
      'Un vecindario residencial apreciado por sus calles arboladas, casas con jardines amplios y ambiente tranquilo, sin alejarse de la ciudad.',
    image: '/images/neighborhoods/miami-shores.jpg',
    imageAlt: 'Casa rodeada de árboles en Miami Shores',
    link: '/es/miami-shores',
  },
  {
    name: 'Aventura',
    description:
      'Una comunidad conocida por sus condominios, campos de golf, centros comerciales y ubicación conveniente entre Miami y Fort Lauderdale.',
    image: '/images/neighborhoods/aventura.jpg',
    imageAlt: 'Edificios residenciales en Aventura',
    link: '/es/aventura',
  },
  {
    name: 'South Miami',
    description:
      'Una comunidad con ambiente de pueblo, calles residenciales, restaurantes locales y acceso conveniente a Coral Gables y otras zonas del sur de Miami.',
    image: '/images/neighborhoods/south-miami.jpg',
    imageAlt: 'Zona residencial de South Miami',
    link: '/es/south-miami',
  },
  {
    name: 'Miami Springs',
    description:
      'Una ciudad residencial con arquitectura distintiva, calles tranquilas y un ambiente comunitario cerca del aeropuerto y del centro de Miami.',
    image: '/images/neighborhoods/miami-springs.jpg',
    imageAlt: 'Casa y paisaje residencial en Miami Springs',
    link: '/es/miami-springs',
  },
]

function MiamiDadeNeighborhoodsPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="bg-ivory-50 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
            Guía de Vecindarios de Miami-Dade
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Explore las Comunidades de Miami-Dade
          </h1>

          <div className="mx-auto my-8 h-px w-20 bg-gold-600" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            Desde vecindarios históricos y calles arboladas hasta comunidades
            urbanas y propiedades frente al agua, Miami-Dade ofrece una gran
            variedad de estilos de vida. Explore nuestras guías para conocer
            mejor cada comunidad.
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
            to="/es/neighborhoods/broward"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 transition-colors hover:text-gold-800"
          >
            Explorar Broward County
            <ArrowRightIcon />
          </Link>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              11 Vecindarios para Descubrir
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Encuentre su Lugar en Miami-Dade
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
            ¿Está Listo para Comprar o Vender en Miami-Dade?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/70">
            Reciba orientación sobre el mercado local y descubra cómo dar el
            siguiente paso con confianza.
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
