import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/coral-gables')({
  component: CoralGablesEs,
  head: () => ({
    meta: [
      {
        title: 'Agente Inmobiliario en Coral Gables y Valor de Casas | Jose Anzola',
      },
      {
        name: 'description',
        content:
          '¿Piensa vender su casa en Coral Gables, FL? Explore los bienes raíces locales, los valores de propiedades y estrategias de venta personalizadas con Jose Anzola en Compass.',
      },
      {
        property: 'og:title',
        content: 'Bienes Raíces en Coral Gables y Valoración de su Casa | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra los bienes raíces de Coral Gables y vea cómo Jose Anzola de Compass puede ayudarle a evaluar su casa y prepararse para una venta exitosa.',
      },
    ],
  }),
})

function CoralGablesEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Neighborhood Hero */}
      <section className="relative min-h-[440px] md:min-h-[560px] flex items-end overflow-hidden bg-luxury-950">
        <img
          src="/images/neighborhoods/coral-gables.jpg"
          alt="Vecindario residencial y bienes raíces en Coral Gables, Florida"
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
            Coral Gables, Florida
          </p>

          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-5">
            Bienes Raíces en Coral Gables
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Explore casas distintivas, el carácter del vecindario y
            oportunidades para comprar o vender bienes raíces en
            Coral Gables, Florida.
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
            Vivir en Coral Gables, Florida
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Coral Gables es una ciudad distintiva del condado de
            Miami-Dade, conocida por su arquitectura de inspiración
            mediterránea, sus calles con paisajismo y sus comunidades
            residenciales cuidadosamente planificadas.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Conocida a menudo como la Ciudad Hermosa (City Beautiful),
            Coral Gables cuenta con residencias históricas, mansiones
            de lujo, propiedades frente al agua y casas contemporáneas.
            Sus zonas residenciales ofrecen una variedad de estilos
            arquitectónicos y tipos de propiedad.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed">
            La ciudad también alberga destinos reconocidos como
            Miracle Mile, la Venetian Pool y la Universidad de Miami.
            Estas comodidades contribuyen al estilo de vida distintivo
            asociado con los bienes raíces de Coral Gables.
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
              ¿Qué Hace Distinto a Coral Gables?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">01</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Arquitectura Emblemática
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                La arquitectura de estilo Mediterráneo (Mediterranean
                Revival), los monumentos históricos y las residencias
                cuidadosamente diseñadas contribuyen al carácter
                reconocible de la ciudad.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">02</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Estilo de Vida y Comodidades
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Coral Gables ofrece restaurantes, tiendas, destinos
                culturales, parques y conexiones convenientes con las
                comunidades vecinas de Miami.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <div className="text-gold-600 text-3xl mb-5">03</div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                Casas de Lujo Distintivas
              </h3>

              <p className="text-luxury-600 leading-relaxed">
                Desde residencias históricas hasta mansiones frente al
                agua y propiedades contemporáneas, Coral Gables ofrece
                una selección diversa de bienes raíces residenciales
                distintivos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Buyers and Sellers */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Seller Content */}
          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Para Propietarios de Coral Gables
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Vender una Casa en Coral Gables
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              ¿Se pregunta cuánto vale su casa en Coral Gables? Ya sea
              que tenga una residencia histórica de estilo
              mediterráneo, una mansión de lujo o una propiedad
              moderna, comprender el valor potencial de mercado de su
              casa es un primer paso importante para vender.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los valores de las propiedades pueden variar según la
              ubicación, el carácter arquitectónico, el estado, el
              tamaño del lote, las renovaciones y las ventas
              comparables recientes. Una evaluación personalizada
              puede ayudar a los propietarios a entender cómo se
              compara su propiedad con otras casas en el mercado.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Jose Anzola de Compass ayuda a los propietarios de Coral
              Gables a evaluar la posición de su propiedad en el
              mercado y a desarrollar una estrategia de precio y
              marketing a la medida. Ya sea que esté listo para listar
              o simplemente explore sus opciones, solicite una
              valoración de su casa para comenzar.
            </p>

            <Link
              to="/seller-valuation"
              className="btn-gold inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Descubra Cuánto Vale mi Casa
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          {/* Buyer Content */}
          <div>
            <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Para Compradores
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Comprar una Casa en Coral Gables
            </h2>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Coral Gables ofrece propiedades de distintos estilos
              arquitectónicos, rangos de precio y entornos
              residenciales, incluidas casas históricas, mansiones de
              lujo y residencias frente al agua.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-6">
              Los compradores deben considerar el estado de la
              propiedad, la ubicación, las ventas comparables y los
              requisitos de construcción o de preservación histórica
              que apliquen al evaluar una propiedad.
            </p>

            <p className="text-luxury-600 leading-relaxed mb-8">
              Ya sea que se mude a Coral Gables, busque una casa de
              lujo distintiva o explore el mercado inmobiliario local,
              Jose puede ayudarle a revisar las opciones disponibles y
              a navegar el proceso de compra.
            </p>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center gap-2 px-7 py-4 rounded-lg"
            >
              Pregunte a Jose sobre Casas en Coral Gables
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Home Valuation Information */}
      <section className="ivory-bg py-20 md:py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            Valores de Casas en Coral Gables
          </p>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8">
            ¿Qué Determina el Valor de su Casa en Coral Gables?
          </h2>

          <div className="gold-divider mb-8" />

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Si está considerando vender su casa en Coral Gables,
            entender los factores que influyen en su valor potencial
            de mercado puede ayudarle a planificar su próximo paso.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Las ventas comparables recientes, el estado de la
            propiedad, las características arquitectónicas, los pies
            cuadrados, el tamaño del lote, las renovaciones y la
            ubicación contribuyen a la posición de una propiedad en el
            mercado. Las características históricas o frente al agua
            también pueden requerir consideración adicional durante el
            proceso de fijación de precio.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-8">
            Una valoración individualizada ofrece un punto de partida
            más relevante que depender únicamente de una estimación
            general en línea. Jose puede ayudarle a revisar las
            características de su propiedad junto con los datos del
            mercado local.
          </p>

          <Link
            to="/seller-valuation"
            className="btn-gold inline-flex items-center gap-2 px-7 py-4 rounded-lg"
          >
            Solicite la Valoración de mi Casa en Coral Gables
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Internal Navigation */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">
            Explore Más Vecindarios de Miami
          </h2>

          <p className="text-luxury-600 leading-relaxed mb-8">
            Compare Coral Gables con comunidades cercanas del área de
            Miami y descubra más oportunidades inmobiliarias en todo
            el sur de Florida.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={pageLink('/south-miami', 'es')}
              className="btn-gold-outline px-6 py-3 rounded-lg"
            >
              South Miami
            </Link>

            <Link
              to={pageLink('/silver-bluff', 'es')}
              className="btn-gold-outline px-6 py-3 rounded-lg"
            >
              Silver Bluff
            </Link>

            <Link
              to={pageLink('/the-roads', 'es')}
              className="btn-gold-outline px-6 py-3 rounded-lg"
            >
              The Roads
            </Link>

            <Link
              to={pageLink('/neighborhoods', 'es')}
              className="btn-gold-outline px-6 py-3 rounded-lg"
            >
              Todos los Vecindarios
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-luxury-950 text-white py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            Bienes Raíces en Coral Gables
          </p>

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            ¿Listo para Vender su Casa en Coral Gables?
          </h2>

          <p className="text-white/75 text-lg leading-relaxed mb-9">
            Ya sea que se prepare para vender una propiedad de lujo,
            explore el valor potencial de su casa o planifique su
            próximo paso, comuníquese con Jose Anzola de Compass para
            hablar de una estrategia inmobiliaria personalizada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/seller-valuation"
              className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg"
            >
              Obtenga la Valoración de mi Casa
              <ArrowRightIcon className="w-4 h-4" />
            </Link>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg"
            >
              Contacte a Jose
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
