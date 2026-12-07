import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/buena-vista')({
  component: BuenaVistaEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Buena Vista, Miami y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore Buena Vista en Miami, Florida. Descubra casas históricas, el carácter del vecindario y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Buena Vista, Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Explore casas, estilo de vida local y oportunidades inmobiliarias en Buena Vista, Miami.',
      },
    ],
  }),
})

function BuenaVistaEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/buena-vista.jpg"
          alt="Vecindario de Buena Vista en Miami, Florida"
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
            Miami, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            Buena Vista
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Encanto histórico, casas distintivas y una ubicación
            central en Miami cerca del Miami Design District.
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
            Bienvenido a Buena Vista
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Buena Vista es un vecindario residencial consolidado de
            Miami, conocido por su arquitectura histórica, sus calles
            arboladas y su cercanía al Miami Design District. Su oferta
            de viviendas incluye encantadoras residencias antiguas,
            propiedades renovadas y casas contemporáneas.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            El vecindario ofrece un entorno residencial cercano a
            tiendas, restaurantes, galerías y destinos culturales. Su
            ubicación central brinda acceso a zonas cercanas como
            Midtown Miami, Wynwood y el Upper Eastside.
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
              ¿Qué Hace Distinto a Buena Vista?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Arquitectura Histórica
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Buena Vista cuenta con residencias históricas,
                detalles arquitectónicos clásicos y calles
                residenciales consolidadas que contribuyen a su
                carácter distintivo.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Acceso al Design District
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Los residentes están cerca del Miami Design District,
                conocido por sus boutiques de lujo, restaurantes,
                instalaciones de arte y destinos arquitectónicos.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Ubicación Central en Miami
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Buena Vista ofrece fácil acceso a Midtown, Wynwood,
                Biscayne Boulevard y otros destinos del núcleo urbano
                de Miami.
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
              Vender una Casa en Buena Vista
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Las propiedades de Buena Vista pueden diferir
              significativamente en estilo arquitectónico, calidad de
              renovación, tamaño del lote y estado. Comprender estas
              características, junto con las ventas comparables
              recientes, es importante al preparar una estrategia de
              listado competitiva.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios a
              evaluar la posición de su propiedad en el mercado y a
              desarrollar una estrategia de marketing que destaque sus
              características distintivas y su atractivo para posibles
              compradores.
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
              Comprar una Casa en Buena Vista
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores que exploran Buena Vista pueden encontrar
              una variedad de propiedades, incluidas casas históricas,
              residencias renovadas y construcciones modernas en un
              vecindario consolidado.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Al evaluar casas, los compradores pueden considerar el
              estado de la propiedad, el historial de renovaciones, las
              dimensiones del lote, la zonificación y cualquier
              requisito de preservación histórica que aplique.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Buena Vista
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
            Explore sus Oportunidades Inmobiliarias en Buena Vista
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender una propiedad o explore
            casas en Buena Vista, comuníquese con Jose para hablar de
            sus metas inmobiliarias.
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
