
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/hallandale-beach')({
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Hallandale Beach, Florida | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore casas, condominios y propiedades en Hallandale Beach, Florida. Conozca las opciones inmobiliarias de esta comunidad costera con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vivir en Hallandale Beach, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Hallandale Beach y explore sus vecindarios y oportunidades inmobiliarias en Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: HallandaleBeachPage,
})

function HallandaleBeachPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/hallandale-beach.jpg"
            alt="Paisaje costero de Hallandale Beach, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Vivir en Hallandale Beach
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Descubra una comunidad costera del sur de Florida con
                condominios, casas residenciales y acceso a playas,
                restaurantes y comercios.
              </p>

              <Link
                to="/es/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Consulte sobre Hallandale Beach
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
              Una Comunidad Costera entre Miami y Fort Lauderdale
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Hallandale Beach es una ciudad costera ubicada en el sur
                de Broward County, cerca de la frontera con Miami-Dade
                County. Su ubicación permite disfrutar de la cercanía
                al océano y del acceso a diferentes áreas comerciales
                y residenciales del sur de Florida.
              </p>

              <p>
                La ciudad ofrece una variedad de propiedades, incluyendo
                condominios cerca de la playa, residencias frente al
                agua, casas unifamiliares y townhomes. Cada zona presenta
                características diferentes en cuanto a ubicación,
                servicios, tipo de vivienda y costos de propiedad.
              </p>

              <p>
                Hallandale Beach cuenta con restaurantes, tiendas,
                espacios recreativos y acceso a las principales vías
                de conexión de la región. Al buscar una propiedad,
                conviene evaluar la condición del edificio o vivienda,
                los costos de asociación y las necesidades de seguro
                cuando correspondan.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Hallandale Beach en Resumen
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Ubicación
                </p>
                <p className="mt-1 font-serif text-xl">
                  Hallandale Beach, Florida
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
                  Costero y Residencial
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
              Bienes Raíces en Hallandale Beach
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Explore las Propiedades de Hallandale Beach
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Desde condominios cerca del océano hasta casas en
              vecindarios residenciales, Hallandale Beach ofrece
              diferentes alternativas inmobiliarias. Comparar la
              ubicación, las características de cada propiedad y
              los costos asociados puede ayudarle a encontrar una
              opción que se ajuste a sus necesidades.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Condominios Cerca del Océano
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore edificios residenciales cerca de la playa,
                revisando sus servicios, cuotas de asociación y
                condiciones de mantenimiento.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Propiedades Frente al Agua
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Considere residencias con vistas o acceso al agua,
                prestando atención a sus características y requisitos
                de mantenimiento.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Casas y Townhomes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare opciones residenciales con diferentes diseños,
                espacios exteriores y características de comunidad.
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
            ¿Está Pensando en Comprar o Vender en Hallandale Beach?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Ya sea que esté buscando un condominio cerca de la playa,
            una casa residencial o que esté preparando su propiedad
            para la venta, conocer el mercado local puede ayudarle
            a tomar decisiones informadas. Jose Anzola puede ayudarle
            a evaluar sus opciones y planificar su próximo paso
            inmobiliario.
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
