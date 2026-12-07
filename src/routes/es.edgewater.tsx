import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/edgewater')({
  component: EdgewaterEs,
  head: () => ({
    meta: [
      {
        title: 'Bienes Raíces en Edgewater, Miami y Guía del Vecindario | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore los bienes raíces de Edgewater en Miami, condominios frente al agua, vistas a la bahía de Biscayne y oportunidades para comprar o vender con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Edgewater, Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra la vida frente al agua y las oportunidades inmobiliarias en Edgewater, Miami.',
      },
    ],
  }),
})

function EdgewaterEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/edgewater.jpg"
          alt="Horizonte frente al agua de Edgewater en Miami y la bahía de Biscayne"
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
            Edgewater
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Residencias frente al agua, torres de condominios
            modernas y vistas amplias de la bahía de Biscayne.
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
            Bienvenido a Edgewater
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Edgewater es un vecindario frente al agua a lo largo de
            la bahía de Biscayne, justo al norte del centro de
            Miami. Conocido por sus residencias modernas en edificios
            altos y su estilo de vida urbano, el vecindario ofrece
            una mezcla de condominios de lujo, edificios
            residenciales consolidados y desarrollos más nuevos.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            Edgewater ofrece acceso a espacios verdes frente al agua
            como Margaret Pace Park, además de tiendas, restaurantes,
            entretenimiento y destinos culturales cercanos en
            Midtown Miami, Wynwood y el Miami Design District.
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
              ¿Qué Hace Distinto a Edgewater?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Vistas a la Bahía de Biscayne
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Muchas residencias frente al agua ofrecen vistas de
                la bahía de Biscayne, del horizonte de Miami y de los
                vecindarios costeros circundantes, según el edificio
                y la ubicación de la unidad.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Vida en Condominio
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Edgewater ofrece una amplia selección de residencias
                en condominio, incluidos edificios con comodidades
                como gimnasios, piscinas, servicios de conserjería y
                salones para residentes.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Comodidad Urbana
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Los residentes disfrutan de acceso a Margaret Pace
                Park, Biscayne Boulevard, restaurantes cercanos y los
                principales destinos de compras y cultura de Miami.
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
              Vender una Propiedad en Edgewater
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Vender un condominio en Edgewater requiere comprender
              los precios específicos de cada edificio, las
              distribuciones, las vistas, las comodidades, las ventas
              comparables recientes y los listados de la competencia.
              Las cuotas mensuales de la asociación y el estado del
              edificio también pueden influir en las decisiones de
              los compradores.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass puede ayudar a los propietarios
              a evaluar su posición en el mercado y a desarrollar una
              estrategia de marketing que destaque las características
              y el atractivo de su residencia.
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
              Comprar una Propiedad en Edgewater
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores pueden explorar una variedad de
              opciones de condominio, desde edificios residenciales
              consolidados hasta torres de lujo más nuevas con vistas
              al agua y comodidades modernas.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Entre las consideraciones importantes se incluyen las
              cuotas de la asociación, la situación financiera del
              edificio, los fondos de reserva, las cuotas especiales,
              los requisitos de inspección, las restricciones de
              alquiler y la elegibilidad de financiamiento.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Edgewater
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
            Explore las Oportunidades Inmobiliarias en Edgewater
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender su condominio o busque
            una residencia en Edgewater, comuníquese con Jose para
            hablar de sus metas.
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
