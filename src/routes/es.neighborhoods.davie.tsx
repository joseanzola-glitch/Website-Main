
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/davie')({
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Davie, Florida | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore casas, townhomes y condominios en Davie, Florida. Conozca sus comunidades residenciales, espacios verdes y opciones inmobiliarias con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vivir en Davie, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Davie y explore sus vecindarios, propiedades y oportunidades inmobiliarias en Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: DaviePage,
})

function DaviePage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/davie.jpg"
            alt="Paisaje residencial con vegetación y espacios verdes en Davie, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Vivir en Davie
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Descubra una comunidad del sur de Florida conocida
                por sus espacios verdes, su ambiente residencial
                y su carácter ecuestre.
              </p>

              <Link
                to="/es/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Consulte sobre Davie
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
              Sobre la Ciudad
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight md:text-4xl">
              Un Ambiente Residencial con Espacios Abiertos
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Davie es una ciudad ubicada en el centro de Broward
                County, con una identidad que combina comunidades
                residenciales, áreas verdes y una reconocida
                tradición ecuestre. Su ambiente tiene un carácter
                diferente al de las zonas costeras más densamente
                desarrolladas del sur de Florida.
              </p>

              <p>
                Una de las características de Davie es la variedad
                de sus vecindarios. Algunas áreas cuentan con
                propiedades en terrenos más amplios y espacios
                exteriores, mientras que otras ofrecen comunidades
                de townhomes y condominios con diferentes servicios.
              </p>

              <p>
                La ciudad también cuenta con parques, senderos,
                comercios y servicios locales. Al buscar una
                propiedad, es importante comparar la ubicación,
                el tamaño del terreno, las características de
                la vivienda y las reglas de cualquier asociación
                comunitaria.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Davie en Resumen
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Ubicación
                </p>
                <p className="mt-1 font-serif text-xl">
                  Davie, Florida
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
                  Casas, Townhomes y Condominios
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Estilo de Vida
                </p>
                <p className="mt-1 font-serif text-xl">
                  Residencial y al Aire Libre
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
              Bienes Raíces en Davie
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Explore las Propiedades de Davie
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Davie ofrece opciones para diferentes preferencias
              de vivienda, desde casas con terrenos amplios hasta
              comunidades residenciales con servicios compartidos.
              Conocer las características de cada zona puede
              ayudarle a encontrar una propiedad adecuada para
              sus necesidades.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Casas con Terrenos Amplios
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore propiedades con mayor espacio exterior,
                jardines y diferentes distribuciones. Compare
                el tamaño del terreno y las características
                de cada vivienda.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Comunidades Residenciales
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Considere vecindarios con diferentes estilos
                de viviendas y servicios comunitarios. Revise
                las reglas, cuotas y responsabilidades de
                mantenimiento correspondientes.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Townhomes y Condominios
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare opciones de menor mantenimiento y
                comunidades con servicios compartidos,
                teniendo en cuenta las cuotas y restricciones
                de cada asociación.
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
            ¿Está Pensando en Comprar o Vender en Davie?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Ya sea que busque una casa con más espacio exterior,
            una propiedad en una comunidad residencial o una
            vivienda de menor mantenimiento, Davie ofrece
            distintas alternativas para explorar. Jose Anzola
            puede ayudarle a evaluar sus opciones de compra
            o desarrollar una estrategia para vender su propiedad.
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
