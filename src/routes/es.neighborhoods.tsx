
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods')({
  head: () => ({
    meta: [
      { title: 'Vecindarios del Sur de Florida | Jose Anzola, Compass' },
      {
        name: 'description',
        content:
          'Explore vecindarios en Miami-Dade y Broward County. Descubra comunidades, estilos de vida y oportunidades inmobiliarias en el sur de Florida con Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Explore los Vecindarios del Sur de Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra comunidades y oportunidades inmobiliarias en Miami-Dade y Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: NeighborhoodsPage,
})

function NeighborhoodsPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="bg-ivory-50 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
            Guía de Vecindarios del Sur de Florida
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Encuentre el Vecindario Ideal para Usted
          </h1>

          <div className="mx-auto my-8 h-px w-20 bg-gold-600" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            Cada comunidad del sur de Florida tiene su propia personalidad,
            estilo de vida y oportunidades inmobiliarias. Explore nuestras
            guías de vecindarios en Miami-Dade y Broward para conocer mejor
            cada zona y encontrar el lugar ideal para su próximo hogar.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              Explore por Condado
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Comunidades que Puede Descubrir
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Link
              to="/es/neighborhoods/miami-dade"
              className="group overflow-hidden rounded-sm border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/neighborhoods/coral-gables.jpg"
                  alt="Residencia y vegetación tropical en Miami-Dade County"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 text-white">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                    11 vecindarios
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl">
                    Miami-Dade County
                  </h3>
                </div>
              </div>

              <div className="p-7 md:p-8">
                <p className="mb-5 text-sm leading-7 text-gray-600">
                  Explore vecindarios diversos, desde comunidades
                  residenciales tranquilas hasta zonas urbanas, distritos
                  culturales y propiedades frente al agua.
                </p>

                <p className="mb-6 text-xs font-medium uppercase tracking-wide text-gray-500">
                  Coral Gables, Miami Shores, Aventura y más
                </p>

                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                  Explorar Vecindarios
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>

            <Link
              to="/es/neighborhoods/broward"
              className="group overflow-hidden rounded-sm border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/neighborhoods/coral-ridge.jpg"
                  alt="Vecindario residencial en Broward County"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 text-white">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                    7 vecindarios
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl">
                    Broward County
                  </h3>
                </div>
              </div>

              <div className="p-7 md:p-8">
                <p className="mb-5 text-sm leading-7 text-gray-600">
                  Descubra comunidades costeras, vecindarios familiares y
                  zonas residenciales con una variedad de estilos de vida y
                  opciones inmobiliarias.
                </p>

                <p className="mb-6 text-xs font-medium uppercase tracking-wide text-gray-500">
                  Coral Ridge, Hollywood, Davie y más
                </p>

                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                  Explorar Vecindarios
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-luxury-950 px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            Su Próximo Capítulo Comienza Aquí
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            ¿Está Pensando en Comprar o Vender una Propiedad?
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
