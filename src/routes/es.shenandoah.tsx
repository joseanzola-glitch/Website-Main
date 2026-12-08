import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/shenandoah')({
  component: ShenandoahEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Shenandoah, Miami | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore los bienes raíces de Shenandoah en Miami, el carácter del vecindario y oportunidades para compradores y vendedores de casas con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Shenandoah, Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra Shenandoah en Miami y explore sus opciones para comprar o vender una casa.',
      },
    ],
  }),
})

function ShenandoahEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Neighborhood hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/shenandoah.jpg"
          alt="Vecindario de Shenandoah en Miami, Florida"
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
            Shenandoah
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Encanto histórico, casas distintivas y una ubicación central en Miami.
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
            Bienvenido a Shenandoah
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Shenandoah es un vecindario residencial consolidado de
            Miami, conocido por su carácter histórico, su vegetación
            madura y su mezcla de estilos arquitectónicos. Sus calles
            presentan casas que reflejan distintas épocas del
            desarrollo residencial de Miami.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Ubicado cerca de Coral Way y La Pequeña Habana (Little
            Havana), Shenandoah ofrece acceso conveniente a zonas
            como Brickell, el centro de Miami y Coral Gables.
            Compradores y propietarios aprecian su combinación de
            carácter de vecindario y ubicación central.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="ivory-bg py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Carácter Local
            </p>

            <h2 className="font-serif text-3xl md:text-5xl font-bold">
              ¿Qué Hace Distinto a Shenandoah?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Carácter Arquitectónico
              </h3>
              <p className="text-luxury-600 leading-relaxed">
                Una mezcla de casas históricas y actualizadas le da a
                Shenandoah una identidad residencial distintiva.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Ubicación Central
              </h3>
              <p className="text-luxury-600 leading-relaxed">
                El vecindario está situado cerca de los principales
                destinos de Miami, incluidos Coral Gables y Brickell.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Calles Consolidadas
              </h3>
              <p className="text-luxury-600 leading-relaxed">
                Los árboles maduros, las cuadras residenciales y los
                diseños variados de casas contribuyen al carácter de
                la zona.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Buyers and sellers */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Para Propietarios
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Vender una Casa en Shenandoah
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Cada casa tiene características que pueden influir en su
              posición en el mercado, como la ubicación, el estado, el
              tamaño del lote, las renovaciones y el carácter
              arquitectónico.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudarle a evaluar
              propiedades comparables, entender las condiciones
              actuales del mercado y desarrollar una estrategia de
              marketing a la medida de su casa.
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
              Comprar una Casa en Shenandoah
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Shenandoah ofrece una variedad de propiedades
              residenciales, desde casas antiguas con detalles
              arquitectónicos originales hasta residencias renovadas
              con acabados modernos.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Comprender el estado de la propiedad, las ventas
              comparables recientes y las consideraciones específicas
              del vecindario puede ayudar a los compradores a tomar
              decisiones informadas.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Shenandoah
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
            Su Camino Inmobiliario en Shenandoah Comienza Aquí
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender o explore su próxima
            casa, comuníquese con Jose para hablar de sus metas
            inmobiliarias.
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
