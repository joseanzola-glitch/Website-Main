import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/silver-bluff')({
  component: SilverBluffEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Silver Bluff, Miami | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore Silver Bluff en Miami: aspectos destacados del vecindario, casas y oportunidades inmobiliarias para compradores y vendedores con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Silver Bluff, Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Silver Bluff en Miami y explore sus opciones para comprar o vender una casa.',
      },
    ],
  }),
})

function SilverBluffEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Neighborhood Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/silver-bluff.jpg"
          alt="Vecindario de Silver Bluff en Miami, Florida"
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
            Silver Bluff
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Calles residenciales consolidadas, casas distintivas y
            una ubicación conveniente cerca de Coconut Grove y
            Coral Gables.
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
            Bienvenido a Silver Bluff
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Silver Bluff es un vecindario residencial consolidado de
            Miami, conocido por su vegetación madura, sus casas
            distintivas y una mezcla de estilos arquitectónicos
            tradicionales y actualizados.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Ubicado cerca de Coral Way, Coconut Grove y Coral Gables,
            Silver Bluff ofrece acceso a algunos de los destinos de
            compras, gastronomía y cultura más conocidos de Miami,
            sin perder su carácter de vecindario residencial.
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
              ¿Qué Hace Distinto a Silver Bluff?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Carácter Residencial
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Las calles consolidadas, la vegetación madura y los
                diseños variados de casas contribuyen a la identidad
                distintiva de Silver Bluff.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Ubicación Conveniente
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Silver Bluff está situado cerca de Coconut Grove,
                Coral Gables y los principales corredores de Miami.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Variedad Arquitectónica
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                El vecindario incluye residencias antiguas, casas
                renovadas y propiedades con mejoras modernas.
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
              Vender una Casa en Silver Bluff
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Al prepararse para vender una casa en Silver Bluff,
              factores como el estado de la propiedad, el tamaño del
              lote, la ubicación, las características arquitectónicas
              y las mejoras recientes pueden influir en las
              decisiones de precio y marketing.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudarle a evaluar
              propiedades comparables, entender las condiciones del
              mercado y crear una estrategia de marketing a la medida
              de su propiedad.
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
              Comprar una Casa en Silver Bluff
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores que exploran Silver Bluff pueden
              encontrar una variedad de propiedades residenciales con
              distintos estilos arquitectónicos, distribuciones y
              niveles de renovación.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Revisar el estado de la propiedad, las ventas
              comparables y las consideraciones específicas del
              vecindario puede ayudar a los compradores a evaluar
              oportunidades y tomar decisiones informadas.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Silver Bluff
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
            Su Camino Inmobiliario en Silver Bluff Comienza Aquí
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que esté considerando vender su casa o explorar
            propiedades en Silver Bluff, comuníquese con Jose para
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
