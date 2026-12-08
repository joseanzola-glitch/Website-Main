
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/pembroke-pines')({
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Pembroke Pines, Florida | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore casas, condominios y townhomes en Pembroke Pines, Florida. Conozca sus comunidades residenciales y opciones inmobiliarias con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vivir en Pembroke Pines, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Pembroke Pines y explore sus vecindarios y oportunidades inmobiliarias en Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: PembrokePinesPage,
})

function PembrokePinesPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/pembroke-pines.jpg"
            alt="Vecindario residencial en Pembroke Pines, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Vivir en Pembroke Pines
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Descubra una comunidad residencial del sur de Florida
                con vecindarios establecidos, parques y una variedad
                de opciones de vivienda.
              </p>

              <Link
                to="/es/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Consulte sobre Pembroke Pines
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
              Una Comunidad Residencial con Espacios para Disfrutar
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Pembroke Pines es una ciudad ubicada en el oeste de
                Broward County. Ofrece una combinación de vecindarios
                residenciales, parques, centros comerciales y servicios
                que forman parte de la vida cotidiana de sus residentes.
              </p>

              <p>
                La ciudad cuenta con diferentes tipos de propiedades,
                incluyendo casas unifamiliares, townhomes, condominios
                y comunidades con acceso controlado. Las opciones
                varían según la ubicación, el diseño de las viviendas,
                el tamaño de los terrenos y los servicios disponibles.
              </p>

              <p>
                Su ubicación permite conectar con otras comunidades
                del sur de Florida mediante las principales vías de
                transporte. Al buscar una propiedad, es recomendable
                comparar los vecindarios, las características de cada
                vivienda y los requisitos de las asociaciones cuando
                correspondan.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Pembroke Pines en Resumen
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Ubicación
                </p>
                <p className="mt-1 font-serif text-xl">
                  Pembroke Pines, Florida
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
                  Suburbano y Residencial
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
              Bienes Raíces en Pembroke Pines
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Explore las Propiedades de Pembroke Pines
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Pembroke Pines ofrece distintas alternativas para
              compradores que buscan una vivienda en Broward County.
              Desde casas unifamiliares hasta comunidades de
              condominios y townhomes, es importante comparar la
              ubicación, los espacios y los costos asociados a cada
              propiedad.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Casas Unifamiliares
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore casas con diferentes distribuciones,
                tamaños de terreno, espacios exteriores y estilos
                arquitectónicos.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Comunidades Residenciales
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare comunidades con servicios compartidos,
                áreas recreativas y requisitos de asociaciones
                de propietarios.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Townhomes y Condominios
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Considere opciones de vivienda con diferentes
                características, servicios y responsabilidades
                de mantenimiento.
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
            ¿Está Pensando en Comprar o Vender en Pembroke Pines?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Ya sea que esté buscando una casa, un townhome o un
            condominio, conocer las opciones disponibles en Pembroke
            Pines puede ayudarle a tomar una decisión informada.
            Si desea vender, una estrategia adecuada de precio y
            presentación también es importante. Jose Anzola puede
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
