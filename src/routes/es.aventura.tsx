import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/aventura')({
  component: AventuraEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Aventura, FL y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore los bienes raíces de Aventura, Florida: condominios frente al agua, casas de lujo, compras y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Aventura, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra residencias frente al agua, condominios de lujo y oportunidades inmobiliarias en Aventura, Florida.',
      },
    ],
  }),
})

function AventuraEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/aventura.jpg"
          alt="Edificios de condominios frente al agua en Aventura, Florida"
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
            Aventura, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            Aventura
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Vida frente al agua, condominios de lujo y compras de
            primer nivel en el noreste del condado de Miami-Dade.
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
            Bienvenido a Aventura
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Aventura es una ciudad en el noreste del condado de
            Miami-Dade conocida por sus comunidades residenciales
            frente al agua, sus condominios de lujo y sus destinos
            de compras. Ubicada cerca del Intracoastal Waterway
            (canal intracostero), ofrece una mezcla de residencias
            en torres, casas adosadas y comunidades cerradas de
            casas unifamiliares.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Los residentes disfrutan de acceso a Aventura Mall, al
            pintoresco Don Soffer Exercise Trail, parques,
            restaurantes y destinos costeros cercanos como Sunny
            Isles Beach. Su ubicación también ofrece conexiones con
            áreas vecinas de los condados de Miami-Dade y Broward.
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
              ¿Qué Hace Distinto a Aventura?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Residencias Frente al Agua
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Aventura cuenta con comunidades de condominios con
                vista a canales, marinas y el paisaje costero
                circundante; las vistas y las comodidades varían
                según el edificio y la residencia.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Compras y Gastronomía
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Aventura Mall es un importante destino regional de
                compras que ofrece tiendas, restaurantes y
                entretenimiento, con restaurantes y negocios
                adicionales en toda la ciudad.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Parques y Recreación
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                El Don Soffer Exercise Trail, los parques de la
                ciudad y los destinos frente al agua cercanos
                ofrecen oportunidades para caminar, hacer
                actividades al aire libre y disfrutar del clima
                del sur de Florida.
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
              Vender una Propiedad en Aventura
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Las propiedades de Aventura varían en comodidades del
              edificio, exposición al agua, distribución,
              características de la comunidad y estado de la
              propiedad. Comprender las ventas comparables, los
              listados de la competencia y las preferencias de los
              compradores es esencial al desarrollar una estrategia
              de precio.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios
              a evaluar la posición de su propiedad en el mercado y
              a crear un enfoque de marketing a la medida que
              destaque sus características distintivas y su valor.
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
              Comprar una Propiedad en Aventura
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores pueden explorar condominios de lujo
              frente al agua, torres residenciales consolidadas,
              casas adosadas y comunidades selectas de casas
              unifamiliares.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Entre las consideraciones importantes pueden incluirse
              las cuotas de la asociación, las cuotas especiales,
              los fondos de reserva, las inspecciones del edificio,
              las restricciones de alquiler, el seguro y la
              elegibilidad de financiamiento.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Aventura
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
            Explore las Oportunidades Inmobiliarias en Aventura
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender su propiedad o
            explore casas en Aventura, comuníquese con Jose para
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
