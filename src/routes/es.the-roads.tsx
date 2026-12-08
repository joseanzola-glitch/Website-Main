import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/the-roads')({
  component: TheRoadsEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en The Roads, Miami | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore el vecindario The Roads en Miami, su carácter residencial, su estilo de vida local y sus oportunidades inmobiliarias con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en The Roads, Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra The Roads en Miami y explore sus opciones para comprar o vender una casa.',
      },
    ],
  }),
})

function TheRoadsEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/the-roads.jpg"
          alt="Vecindario The Roads en Miami, Florida"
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
            The Roads
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Calles arboladas, casas distintivas y un entorno
            residencial cerca del corazón de Miami.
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
            Bienvenido a The Roads
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            The Roads es un vecindario consolidado de Miami conocido
            por sus calles arboladas, su ambiente residencial y su
            mezcla de estilos arquitectónicos. Sus casas van desde
            residencias antiguas de carácter histórico hasta
            propiedades actualizadas con características
            contemporáneas.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Situado al suroeste de Brickell, The Roads ofrece acceso
            conveniente al centro de Miami, Coconut Grove y Coral
            Gables. Su ubicación lo convierte en una zona atractiva
            para los compradores que buscan un entorno residencial
            cerca de los principales destinos de Miami.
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
              ¿Qué Hace Distinto a The Roads?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Carácter Residencial
              </h3>
              <p className="text-luxury-600 leading-relaxed">
                Las calles consolidadas y la variedad de estilos de
                casas le dan a The Roads su carácter distintivo.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Ubicación Central en Miami
              </h3>
              <p className="text-luxury-600 leading-relaxed">
                El vecindario está cerca de Brickell y ofrece
                conexiones con otras zonas importantes de Miami.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>
              <h3 className="font-serif text-2xl font-bold mb-4">
                Variedad Arquitectónica
              </h3>
              <p className="text-luxury-600 leading-relaxed">
                Los compradores pueden explorar propiedades con
                influencias de diseño tradicionales, históricas y
                modernas.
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
              Vender una Casa en The Roads
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              El estado de una casa, su ubicación, el tamaño del
              lote, el estilo arquitectónico y las mejoras pueden
              influir en su posición en el mercado.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudarle a revisar
              propiedades comparables, evaluar las condiciones del
              mercado y planificar una estrategia de marketing a la
              medida de su propiedad.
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
              Comprar una Casa en The Roads
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              The Roads ofrece una variedad de propiedades
              residenciales, incluidas casas consolidadas,
              residencias renovadas y diseños más nuevos.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Comprender las características de la propiedad, las
              ventas comparables y las consideraciones del vecindario
              puede ayudar a los compradores a tomar decisiones
              informadas.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre The Roads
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
            Explore sus Opciones Inmobiliarias en The Roads
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que esté considerando vender su casa o explorar
            propiedades en The Roads, comuníquese con Jose para
            hablar de sus próximos pasos.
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
