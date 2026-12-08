import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/miami-springs')({
  component: MiamiSpringsEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Miami Springs, FL y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore los bienes raíces de Miami Springs, Florida, casas históricas, parques locales y oportunidades para compradores y vendedores de casas con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Miami Springs | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra el encanto histórico, los vecindarios residenciales y las oportunidades inmobiliarias en Miami Springs, Florida.',
      },
    ],
  }),
})

function MiamiSpringsEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/miami-springs.jpg"
          alt="Arquitectura histórica y carácter residencial en Miami Springs, Florida"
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
            Miami Springs, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            Miami Springs
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Arquitectura histórica, calles residenciales
            consolidadas y una comunidad distintiva cerca del
            Aeropuerto Internacional de Miami.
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
            Bienvenido a Miami Springs
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Miami Springs es una ciudad incorporada del condado de
            Miami-Dade conocida por su carácter histórico, sus calles
            residenciales consolidadas y su arquitectura distintiva.
            Fundada en la década de 1920, la ciudad incluye casas
            influenciadas por los estilos Pueblo Revival,
            Mediterranean Revival y otros estilos arquitectónicos.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Ubicada cerca del Aeropuerto Internacional de Miami,
            Miami Springs ofrece acceso a parques locales,
            instalaciones recreativas, negocios del vecindario y las
            principales rutas de transporte. Monumentos históricos
            como la Curtiss Mansion contribuyen a la identidad única
            de la ciudad.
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
              ¿Qué Hace Distinto a Miami Springs?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Arquitectura Histórica
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Miami Springs cuenta con residencias históricas e
                influencias arquitectónicas que reflejan el
                desarrollo de la ciudad a principios del siglo XX.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Parques y Recreación
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Los residentes tienen acceso a parques del
                vecindario, instalaciones recreativas comunitarias y
                espacios al aire libre que favorecen un estilo de
                vida activo.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Ubicación Conveniente
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                La ciudad ofrece cercanía al Aeropuerto Internacional
                de Miami y acceso a las principales vías que conectan
                a los residentes con centros de empleo y destinos en
                todo Miami-Dade.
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
              Vender una Casa en Miami Springs
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Las propiedades de Miami Springs varían en estilo
              arquitectónico, antigüedad, tamaño del lote,
              renovaciones y estado general. Revisar las ventas
              comparables y los listados de la competencia es
              importante para establecer una estrategia de precio y
              marketing adecuada.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios
              a evaluar la posición de su propiedad en el mercado y a
              desarrollar un enfoque de marketing a la medida que
              destaque sus características únicas y su atractivo.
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
              Comprar una Casa en Miami Springs
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores que exploran Miami Springs pueden
              encontrar residencias históricas, casas unifamiliares
              actualizadas y propiedades con una variedad de estilos
              arquitectónicos y configuraciones de lote.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Entre las consideraciones importantes pueden incluirse
              el estado de la propiedad, el historial de
              renovaciones, las regulaciones locales de construcción,
              las zonas de inundación, el seguro y el posible ruido
              relacionado con el aeropuerto.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Miami Springs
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
            Explore las Oportunidades Inmobiliarias en Miami Springs
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender su casa o explore
            propiedades en Miami Springs, comuníquese con Jose para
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
