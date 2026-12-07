import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/doral')({
  component: DoralEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Doral, FL y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore los bienes raíces de Doral, Florida, sus comodidades locales, comunidades residenciales y oportunidades para compradores y vendedores de casas con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Doral, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Doral, Florida y explore sus opciones para comprar o vender una casa con Jose Anzola.',
      },
    ],
  }),
})

function DoralEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Neighborhood Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/doral.jpg"
          alt="Vecindario de Doral en el condado de Miami-Dade, Florida"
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
            Condado de Miami-Dade, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            Doral
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Comunidades modernas, hermosos parques y un estilo de
            vida dinámico en una de las ciudades distintivas del
            condado de Miami-Dade.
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
            Bienvenido a Doral
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Ubicada al oeste del Aeropuerto Internacional de Miami,
            Doral es una ciudad próspera del condado de Miami-Dade
            conocida por sus comunidades residenciales, distritos
            comerciales, parques y destinos de compras. La ciudad
            ofrece una mezcla de casas contemporáneas, casas
            adosadas, condominios y comunidades cerradas.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Los residentes disfrutan de destinos como Downtown
            Doral, CityPlace Doral y Doral Central Park. Con fácil
            acceso a las principales autopistas y centros de empleo,
            Doral ofrece una variedad de opciones residenciales y de
            estilo de vida.
          </p>
        </div>
      </section>

      {/* Neighborhood Highlights */}
      <section className="ivory-bg py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Aspectos Destacados del Vecindario
            </p>

            <h2 className="font-serif text-3xl md:text-5xl font-bold">
              ¿Qué Hace Distinto a Doral?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Comunidades Residenciales
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Doral ofrece una mezcla de vecindarios cerrados,
                casas unifamiliares, casas adosadas y comunidades de
                condominios con una variedad de comodidades.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Compras y Gastronomía
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Downtown Doral y CityPlace Doral ofrecen
                restaurantes, destinos de compras y espacios para
                actividades comunitarias.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Parques y Recreación
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Doral cuenta con parques públicos, senderos para
                caminar, instalaciones recreativas y espacios al aire
                libre en toda la ciudad.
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
              Vender una Casa en Doral
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Vender una propiedad en Doral requiere comprender su
              ubicación, las comodidades de la comunidad, el estado
              de la propiedad, las ventas comparables recientes y la
              demanda de compradores. Características como el espacio
              exterior, las renovaciones y las instalaciones
              comunitarias también pueden influir en cómo se
              posiciona una propiedad.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios
              a evaluar la posición de su propiedad en el mercado,
              revisar listados comparables y desarrollar una
              estrategia de marketing personalizada diseñada para
              atraer a compradores calificados.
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
              Comprar una Casa en Doral
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Doral ofrece una variedad de opciones de vivienda,
              desde condominios y casas adosadas modernos hasta
              amplias casas unifamiliares y propiedades en
              comunidades cerradas.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Los compradores pueden comparar ubicaciones,
              comodidades de la comunidad, cuotas de asociación,
              características de la propiedad y ventas recientes al
              evaluar sus opciones en Doral.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Doral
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
            Explore sus Oportunidades Inmobiliarias en Doral
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender su casa o explore
            propiedades en Doral, comuníquese con Jose para hablar
            de sus metas inmobiliarias.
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
