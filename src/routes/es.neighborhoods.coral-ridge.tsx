
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/coral-ridge')({
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Coral Ridge, Fort Lauderdale | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore propiedades y casas en Coral Ridge, Fort Lauderdale. Descubra viviendas, comunidades y oportunidades inmobiliarias con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vivir en Coral Ridge, Fort Lauderdale | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Conozca Coral Ridge y explore sus opciones inmobiliarias en Fort Lauderdale, Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: CoralRidgePage,
})

function CoralRidgePage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/coral-ridge.jpg"
            alt="Vecindario residencial en Coral Ridge, Fort Lauderdale, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Vivir en Coral Ridge
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Descubra una comunidad residencial de Fort Lauderdale
                conocida por sus calles arboladas, propiedades variadas
                y su ubicación cerca de la costa.
              </p>

              <Link
                to="/es/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Consulte sobre Coral Ridge
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_1fr] md:items-start">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              Sobre la Comunidad
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight md:text-4xl">
              Un Vecindario Residencial en Fort Lauderdale
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Coral Ridge es una comunidad residencial ubicada en
                Fort Lauderdale, en Broward County. Se caracteriza por
                sus calles arboladas, diferentes estilos de viviendas
                y una ubicación conveniente cerca de las playas, tiendas
                y restaurantes de la ciudad.
              </p>

              <p>
                La zona ofrece una variedad de propiedades, incluyendo
                casas unifamiliares, condominios y residencias frente al
                agua. Algunas propiedades cuentan con acceso a canales
                navegables, espacios exteriores y características que
                atraen a compradores interesados en un estilo de vida
                costero.
              </p>

              <p>
                Al explorar Coral Ridge, es importante comparar la
                ubicación de cada propiedad, sus características,
                condiciones, posibles costos de mantenimiento y
                requisitos de asociaciones cuando correspondan.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Coral Ridge en Resumen
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Ubicación
                </p>
                <p className="mt-1 font-serif text-xl">
                  Fort Lauderdale, Florida
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Condado
                </p>
                <p className="mt-1 font-serif text-xl">Broward County</p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Tipos de Propiedades
                </p>
                <p className="mt-1 font-serif text-xl">
                  Casas y Condominios
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Estilo de Vida
                </p>
                <p className="mt-1 font-serif text-xl">
                  Residencial y Costero
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              Bienes Raíces en Coral Ridge
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Explore las Propiedades de Coral Ridge
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Coral Ridge ofrece diferentes opciones inmobiliarias
              para quienes buscan vivir en Fort Lauderdale. Desde
              residencias unifamiliares hasta condominios y propiedades
              frente al agua, cada opción presenta características
              distintas que vale la pena comparar.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Casas Unifamiliares
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore casas con diferentes diseños, tamaños de terreno,
                espacios exteriores y estilos arquitectónicos.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Propiedades Frente al Agua
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Considere residencias cerca de canales y vías navegables,
                prestando atención al acceso al agua y al mantenimiento.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Condominios
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare edificios, servicios, cuotas de asociación,
                condiciones de mantenimiento y características de
                cada propiedad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
            Asesoría Inmobiliaria Local
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            ¿Está Pensando en Comprar o Vender en Coral Ridge?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Ya sea que esté buscando una casa, un condominio o una
            propiedad frente al agua, conocer el mercado local puede
            ayudarle a tomar una decisión informada. Si desea vender,
            una estrategia adecuada de precio y presentación también
            puede marcar una diferencia importante. Jose Anzola puede
            ayudarle a evaluar sus opciones y planificar su próximo
            paso inmobiliario.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/es/buy"
              className="inline-flex items-center justify-center gap-2 bg-gold-600 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
            >
              Buscar una Propiedad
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
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 text-sm">
          <Link
            to="/es/neighborhoods/broward"
            className="font-semibold text-gold-700 hover:text-gold-800"
          >
            ← Volver a los Vecindarios de Broward
          </Link>

          <Link
            to="/es/neighborhoods"
            className="font-semibold text-gold-700 hover:text-gold-800"
          >
            Explorar Todos los Vecindarios
          </Link>
        </div>
      </section>
    </main>
  )
}
