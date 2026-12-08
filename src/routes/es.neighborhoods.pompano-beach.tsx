
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/pompano-beach')({
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Pompano Beach, Florida | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore casas, condominios y propiedades frente al agua en Pompano Beach, Florida. Conozca las opciones inmobiliarias con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vivir en Pompano Beach, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Pompano Beach y explore sus comunidades costeras y oportunidades inmobiliarias en Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: PompanoBeachPage,
})

function PompanoBeachPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/pompano-beach.jpg"
            alt="Vista costera de Pompano Beach, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Vivir en Pompano Beach
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Descubra una ciudad costera del sur de Florida con
                playas, vías navegables y una variedad de comunidades
                residenciales cerca del océano.
              </p>

              <Link
                to="/es/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Consulte sobre Pompano Beach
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
              Un Estilo de Vida Costero en el Sur de Florida
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Pompano Beach es una ciudad costera ubicada en el
                este de Broward County, junto al océano Atlántico.
                Su ubicación ofrece acceso a playas, restaurantes,
                comercios y diferentes actividades junto al agua.
              </p>

              <p>
                La ciudad también cuenta con vías navegables y
                comunidades ubicadas cerca del Intracoastal Waterway.
                Algunas propiedades ofrecen acceso al agua o vistas
                costeras, mientras que otras se encuentran en
                vecindarios residenciales más alejados de la playa.
              </p>

              <p>
                El mercado inmobiliario incluye condominios,
                casas unifamiliares, townhomes y propiedades frente
                al agua. Al comparar opciones, conviene considerar
                la ubicación, el estado de la propiedad, las cuotas
                de asociación y los costos relacionados con el
                mantenimiento de una vivienda costera.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Pompano Beach en Resumen
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Ubicación
                </p>
                <p className="mt-1 font-serif text-xl">
                  Pompano Beach, Florida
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
                  Casas, Condominios y Propiedades Frente al Agua
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Estilo de Vida
                </p>
                <p className="mt-1 font-serif text-xl">
                  Costero y Recreativo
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
              Bienes Raíces en Pompano Beach
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Explore las Propiedades de Pompano Beach
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Desde viviendas cerca de la playa hasta propiedades
              ubicadas junto a canales y vías navegables, Pompano
              Beach ofrece distintas opciones para quienes buscan
              vivir cerca del agua. Cada ubicación tiene características
              y consideraciones diferentes.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Condominios Costeros
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore condominios cerca de la playa y del océano.
                Compare vistas, servicios, cuotas y documentos
                de asociación antes de comprar.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Propiedades Frente al Agua
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Considere viviendas junto al Intracoastal Waterway
                o canales locales. Revise el acceso al agua,
                las características del muelle y los costos
                de mantenimiento.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Casas y Townhomes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare viviendas unifamiliares y townhomes en
                diferentes vecindarios, considerando el espacio,
                la ubicación y las características de cada propiedad.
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
            ¿Está Pensando en Comprar o Vender en Pompano Beach?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Comprar o vender una propiedad en una ciudad costera
            requiere considerar factores como la ubicación, el
            estado del inmueble, los costos de asociación y las
            características de la propiedad. Jose Anzola puede
            ayudarle a explorar sus opciones y desarrollar una
            estrategia para su próximo paso inmobiliario.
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
