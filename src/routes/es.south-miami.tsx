import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/south-miami')({
  component: SouthMiamiEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en South Miami, FL y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Descubra los bienes raíces de South Miami, vecindarios residenciales, compras en el centro y oportunidades para compradores y vendedores con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en South Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Explore casas, aspectos destacados del vecindario y oportunidades inmobiliarias en South Miami, Florida.',
      },
    ],
  }),
})

function SouthMiamiEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/south-miami.jpg"
          alt="Vecindario de South Miami, Florida, y calles del centro"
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
            South Miami, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            South Miami
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Calles residenciales arboladas, restaurantes locales y un
            vibrante centro en el corazón del condado de Miami-Dade.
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
            Bienvenido a South Miami
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            South Miami es una ciudad incorporada del condado de
            Miami-Dade conocida por sus vecindarios residenciales
            consolidados, sus calles arboladas y su centro peatonal.
            La ciudad ofrece una variedad de estilos de vivienda,
            incluidas casas unifamiliares tradicionales, residencias
            renovadas, casas adosadas y condominios.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            El centro de South Miami cuenta con restaurantes,
            tiendas locales y destinos de entretenimiento. La ciudad
            también ofrece acceso conveniente a la estación South
            Miami del Metrorail, a la cercana Coral Gables y a la
            zona de la Universidad de Miami en la vecina Coral
            Gables.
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
              ¿Qué Hace Distinto a South Miami?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Carácter Residencial
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Los vecindarios consolidados cuentan con vegetación
                madura, estilos de casas diversos y calles
                residenciales con el ambiente distintivo de South
                Miami.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Estilo de Vida del Centro
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                El centro de South Miami ofrece restaurantes, tiendas
                y negocios locales, lo que permite disfrutar de
                compras y gastronomía cerca de las zonas
                residenciales.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Transporte y Accesibilidad
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                La estación South Miami del Metrorail y las
                principales vías cercanas ofrecen opciones de
                transporte hacia centros de empleo y destinos en todo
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
              Vender una Casa en South Miami
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Las propiedades de South Miami pueden variar
              considerablemente en tamaño del lote, estado de la
              casa, calidad de las renovaciones y ubicación.
              Comprender las ventas comparables recientes y los
              listados de la competencia ayuda a establecer una
              estrategia de precio y marketing bien fundamentada.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios
              a evaluar la posición de su propiedad en el mercado y a
              desarrollar una estrategia de marketing a la medida
              para llegar a posibles compradores.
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
              Comprar una Casa en South Miami
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores que exploran South Miami pueden
              encontrar casas unifamiliares, residencias renovadas,
              casas adosadas y condominios en una variedad de
              ubicaciones.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Entre las consideraciones importantes pueden incluirse
              el estado de la propiedad, las dimensiones del lote, la
              zonificación local, el seguro y la cercanía a las
              comodidades del centro y al transporte.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre South Miami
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
            Explore las Oportunidades Inmobiliarias en South Miami
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender su casa o explore
            propiedades en South Miami, comuníquese con Jose para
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
