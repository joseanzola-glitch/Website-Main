import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/miami-shores')({
  component: MiamiShoresEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Miami Shores y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore los bienes raíces de Miami Shores, casas históricas, calles arboladas y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Miami Shores | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra casas, comodidades del vecindario y oportunidades inmobiliarias en Miami Shores, Florida.',
      },
    ],
  }),
})

function MiamiShoresEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/miami-shores.jpg"
          alt="Vecindario residencial en Miami Shores, Florida"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 md:pb-20 text-white">
          <Link
            to={pageLink('/neighborhoods', 'es')}
            className="inline-block text-sm text-white/80 hover:text-white mb-6"
          >
            ← Todos los Vecindarios
          </Link>

          <p className="text-xs uppercase tracking-[0.25em] text-white/80 mb-4">
            Miami Shores, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            Miami Shores
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Calles arboladas, arquitectura distintiva y el encanto
            residencial consolidado cerca de la bahía de Biscayne.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            Descubra el Vecindario
          </p>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8">
            Bienvenido a Miami Shores
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Miami Shores es una villa incorporada en el noreste del
            condado de Miami-Dade, conocida por sus calles
            residenciales consolidadas, su vegetación madura y su
            variedad arquitectónica. La comunidad ofrece una mezcla
            de residencias históricas, casas renovadas y propiedades
            contemporáneas.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Ubicada cerca de la bahía de Biscayne, Miami Shores
            ofrece acceso a parques locales, instalaciones
            recreativas, negocios del vecindario y destinos en todo
            el Gran Miami. Su carácter residencial y su variedad de
            estilos de casas la convierten en una opción distintiva
            para los compradores que exploran la zona.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="ivory-bg py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Aspectos Destacados del Vecindario
            </p>

            <h2 className="font-serif text-3xl md:text-5xl font-bold">
              ¿Qué Hace Distinto a Miami Shores?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Carácter Arquitectónico
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Miami Shores presenta una gama de estilos
                arquitectónicos, incluidas residencias históricas de
                estilo Mediterráneo (Mediterranean Revival), casas de
                mediados del siglo XX y propiedades contemporáneas
                actualizadas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Parques y Recreación
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Los residentes tienen acceso a parques locales y
                comodidades recreativas, incluidas instalaciones
                deportivas comunitarias y espacios al aire libre. La
                disponibilidad y el acceso pueden variar según la
                instalación.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Ubicación Conveniente
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                La villa está ubicada cerca de Biscayne Boulevard y
                ofrece acceso a tiendas, restaurantes, destinos
                frente al agua y los principales vecindarios de
                Miami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Buyers and Sellers */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Para Propietarios
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Vender una Casa en Miami Shores
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Las casas de Miami Shores varían en antigüedad,
              arquitectura, tamaño del lote, renovaciones y cercanía
              a la bahía de Biscayne. Comprender estas
              características, junto con las ventas comparables
              recientes y los listados de la competencia, ayuda a
              establecer una estrategia de precio y marketing bien
              fundamentada.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios
              a evaluar la posición de su propiedad en el mercado y a
              desarrollar una estrategia personalizada para mostrar
              sus características a posibles compradores.
            </p>

            <Link
              to="/seller-valuation"
              className="btn-gold inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Solicite una Valoración de su Casa
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Para Compradores
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Comprar una Casa en Miami Shores
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores que exploran Miami Shores pueden
              encontrar una selección de casas históricas,
              residencias actualizadas y propiedades contemporáneas
              en calles residenciales consolidadas.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Entre las consideraciones importantes pueden incluirse
              el estado de la propiedad, el historial de
              renovaciones, los requisitos de seguro, la designación
              de zona de inundación, las dimensiones del lote y las
              regulaciones locales de construcción aplicables.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Miami Shores
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-luxury-950 text-white py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            Conectemos
          </p>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            Explore las Oportunidades Inmobiliarias en Miami Shores
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender su casa o explore
            propiedades en Miami Shores, comuníquese con Jose para
            hablar de sus metas inmobiliarias.
          </p>

          <Link
            to={pageLink('/contact', 'es')}
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-lg"
          >
            Contacte a Jose
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
