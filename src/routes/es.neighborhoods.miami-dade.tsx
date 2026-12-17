
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/es/neighborhoods/miami-dade')({
  component: MiamiDadeNeighborhoods,
  head: () => ({
    meta: [
      {
        title: 'Vecindarios de Miami-Dade | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore 11 vecindarios de Miami-Dade, conozca sus comunidades y descubra oportunidades inmobiliarias con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Vecindarios de Miami-Dade | Jose Anzola, Compass',
      },
      {
        property: 'og:description',
        content:
          'Descubra 11 comunidades de Miami-Dade y explore oportunidades inmobiliarias locales con Jose Anzola de Compass.',
      },
    ],
  }),
})

const neighborhoods = [
  {
    name: 'Shenandoah',
    location: 'Miami, Florida',
    description:
      'Carácter histórico, calles residenciales consolidadas y casas con diseños distintivos.',
    image: '/images/neighborhoods/shenandoah.jpg',
    link: '/es/shenandoah',
  },
  {
    name: 'The Roads',
    location: 'Miami, Florida',
    description:
      'Calles arboladas y vida residencial cerca de Brickell y Downtown Miami.',
    image: '/images/neighborhoods/the-roads.jpg',
    link: '/es/the-roads',
  },
  {
    name: 'Silver Bluff',
    location: 'Miami, Florida',
    description:
      'Una comunidad residencial establecida cerca de Coral Way y Coconut Grove.',
    image: '/images/neighborhoods/silver-bluff.jpg',
    link: '/es/silver-bluff',
  },
  {
    name: 'Coral Gables',
    location: 'Coral Gables, Florida',
    description:
      'Arquitectura de inspiración mediterránea, calles hermosas y casas con carácter propio.',
    image: '/images/neighborhoods/coral-gables.jpg',
    link: '/es/coral-gables',
  },
  {
    name: 'Doral',
    location: 'Doral, Florida',
    description:
      'Modernas comunidades residenciales, parques, tiendas, restaurantes y un estilo de vida dinámico.',
    image: '/images/neighborhoods/doral.jpg',
    link: '/es/doral',
  },
  {
    name: 'Buena Vista',
    location: 'Miami, Florida',
    description:
      'Casas históricas, calles arboladas y encanto residencial cerca del Miami Design District.',
    image: '/images/neighborhoods/buena-vista.jpg',
    link: '/es/buena-vista',
  },
  {
    name: 'Edgewater',
    location: 'Miami, Florida',
    description:
      'Condominios frente al agua, vistas a Biscayne Bay y un estilo de vida urbano cerca de Downtown Miami.',
    image: '/images/neighborhoods/edgewater.jpg',
    link: '/es/edgewater',
  },
  {
    name: 'Miami Shores',
    location: 'Miami Shores, Florida',
    description:
      'Calles residenciales consolidadas, arquitectura distintiva y encanto comunitario cerca de Biscayne Bay.',
    image: '/images/neighborhoods/miami-shores.jpg',
    link: '/es/miami-shores',
  },
  {
    name: 'Aventura',
    location: 'Aventura, Florida',
    description:
      'Residencias frente al agua, comunidades de condominios, tiendas exclusivas y comodidad cerca de la costa.',
    image: '/images/neighborhoods/aventura.jpg',
    link: '/es/aventura',
  },
  {
    name: 'South Miami',
    location: 'South Miami, Florida',
    description:
      'Calles residenciales arboladas, restaurantes locales y un centro vibrante con fácil acceso al transporte.',
    image: '/images/neighborhoods/south-miami.jpg',
    link: '/es/south-miami',
  },
  {
    name: 'Miami Springs',
    location: 'Miami Springs, Florida',
    description:
      'Arquitectura histórica, vecindarios residenciales establecidos y una identidad comunitaria distintiva.',
    image: '/images/neighborhoods/miami-springs.jpg',
    link: '/es/miami-springs',
  },
]

function MiamiDadeNeighborhoods() {
  return (
    <div className="bg-white text-luxury-950">

      {/* Page Introduction */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
            Explore el Sur de Florida
          </div>

          <div className="gold-divider mx-auto mb-6" />

          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Explore los Vecindarios
            <span className="block text-gradient-gold mt-2">
              de Miami-Dade
            </span>
          </h1>

          <p className="text-luxury-600 text-lg leading-relaxed max-w-3xl mx-auto">
            Desde comunidades residenciales históricas y calles arboladas
            hasta propiedades frente al agua y casas de lujo, Miami-Dade
            ofrece una gran variedad de vecindarios y estilos de vida.
            Descubra estas comunidades y explore oportunidades inmobiliarias
            en todo el condado.
          </p>

        </div>
      </section>

      {/* County Switcher */}
      <section className="px-6 pb-12">
        <div className="max-w-3xl mx-auto">

          <p className="text-center text-xs uppercase tracking-[0.2em] text-luxury-500 font-semibold mb-5">
            Explore Vecindarios por Condado
          </p>

          <div className="grid grid-cols-2 gap-3 max-w-xl mx-auto">

            <div className="bg-gold-600 text-white rounded-lg py-4 px-3 text-center font-semibold shadow-md">
              Condado de Miami-Dade
            </div>

            <Link
              to="/es/neighborhoods/broward"
              className="bg-white border border-gold-600 text-gold-600 rounded-lg py-4 px-3 text-center font-semibold hover:bg-gold-50 transition-colors"
            >
              Condado de Broward
              <ArrowRightIcon className="inline w-4 h-4 ml-2" />
            </Link>

          </div>

        </div>
      </section>

      {/* Neighborhood Cards */}
      <section className="ivory-bg py-16 md:py-24 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">
              Descubra las Comunidades de Miami-Dade
            </h2>

            <p className="text-luxury-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Explore 11 comunidades distintivas, cada una con su propio
              carácter residencial, estilo de vida y oportunidades
              inmobiliarias.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >

                <div className="relative aspect-[4/3] overflow-hidden bg-luxury-100">

                  <img
                    src={neighborhood.image}
                    alt={`${neighborhood.name}, vecindario en el condado de Miami-Dade, Florida`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">

                    <p className="text-xs uppercase tracking-[0.2em] mb-2 text-white/80">
                      {neighborhood.location}
                    </p>

                    <h3 className="font-serif text-3xl md:text-4xl font-bold">
                      {neighborhood.name}
                    </h3>

                  </div>

                </div>

                <div className="p-6 md:p-8">

                  <p className="text-luxury-600 leading-relaxed mb-5">
                    {neighborhood.description}
                  </p>

                  <div className="flex items-center gap-2 text-gold-600 font-semibold text-sm">
                    Explore el Vecindario
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* Neighborhood Directory */}
      <section className="py-16 md:py-20 px-6 bg-white">

        <div className="max-w-6xl mx-auto">

          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5 text-center">
            Directorio Inmobiliario de Miami-Dade
          </h2>

          <p className="text-luxury-600 text-lg text-center max-w-3xl mx-auto mb-10">
            Conozca más sobre los mercados inmobiliarios locales y las
            oportunidades para comprar o vender una propiedad en estas
            comunidades de Miami-Dade.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="text-gold-600 font-semibold hover:underline py-2"
              >
                Bienes Raíces en {neighborhood.name} →
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* Seller CTA */}
      <section className="py-20 md:py-24 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <div className="gold-divider mx-auto mb-6" />

          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            ¿Está pensando en vender su propiedad en Miami-Dade?
          </h2>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Vender una propiedad en Miami-Dade requiere más que simplemente
            ponerla en el mercado. Cada vecindario tiene sus propias
            condiciones de mercado, expectativas de los compradores y
            oportunidades.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-10">
            Jose Anzola de Compass ayuda a los propietarios a comprender
            el posible valor de mercado de su propiedad, evaluar la
            competencia local y desarrollar una estrategia de venta
            personalizada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <Link
              to="/es/seller-valuation"
              className="btn-gold px-8 py-4 rounded-lg text-base"
            >
              Descubra Cuánto Vale Mi Propiedad
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>

            <Link
              to="/es/contact"
              className="btn-gold-outline px-8 py-4 rounded-lg text-base"
            >
              Hable con Jose sobre la Venta
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}
