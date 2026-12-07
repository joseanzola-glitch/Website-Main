import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'
import { pageLink } from '../lib/language'

export const Route = createFileRoute('/es/neighborhoods')({
  component: NeighborhoodsEs,
  head: () => ({
    meta: [
      {
        title: 'Vecindarios de Miami | Comprar, Vender y Valor de Casas | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore los vecindarios de Miami, los bienes raíces locales y el valor de las viviendas. ¿Piensa vender en Coral Gables, Doral, Miami Shores o zonas cercanas? Comuníquese con Jose Anzola de Compass.',
      },
      {
        property: 'og:title',
        content: 'Explore los Vecindarios de Miami | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Descubra 11 vecindarios distintivos del área de Miami y explore sus opciones para comprar o vender bienes raíces con Jose Anzola de Compass.',
      },
    ],
  }),
})

/*
  Each link goes to the Spanish neighborhood page if it exists, otherwise
  to the English one. Which pages exist in Spanish is set in src/lib/language.ts
*/
const neighborhoods = [
  {
    name: 'Shenandoah',
    location: 'Miami, Florida',
    description:
      'Carácter histórico, calles residenciales consolidadas y casas distintivas de Miami.',
    image: '/images/neighborhoods/shenandoah.jpg',
    link: '/shenandoah',
  },
  {
    name: 'The Roads',
    location: 'Miami, Florida',
    description:
      'Calles arboladas y vida residencial cerca de Brickell y el centro de Miami.',
    image: '/images/neighborhoods/the-roads.jpg',
    link: '/the-roads',
  },
  {
    name: 'Silver Bluff',
    location: 'Miami, Florida',
    description:
      'Una comunidad residencial consolidada cerca de Coral Way y Coconut Grove.',
    image: '/images/neighborhoods/silver-bluff.jpg',
    link: '/silver-bluff',
  },
  {
    name: 'Coral Gables',
    location: 'Coral Gables, Florida',
    description:
      'Arquitectura de inspiración mediterránea, calles hermosas y casas distintivas.',
    image: '/images/neighborhoods/coral-gables.jpg',
    link: '/coral-gables',
  },
  {
    name: 'Doral',
    location: 'Doral, Florida',
    description:
      'Comunidades residenciales modernas, hermosos parques, compras, restaurantes y un estilo de vida dinámico en Miami-Dade.',
    image: '/images/neighborhoods/doral.jpg',
    link: '/doral',
  },
  {
    name: 'Buena Vista',
    location: 'Miami, Florida',
    description:
      'Casas históricas, calles arboladas y encanto residencial cerca del Miami Design District.',
    image: '/images/neighborhoods/buena-vista.jpg',
    link: '/buena-vista',
  },
  {
    name: 'Edgewater',
    location: 'Miami, Florida',
    description:
      'Condominios frente al agua, vistas a la bahía de Biscayne y vida urbana contemporánea cerca del centro de Miami.',
    image: '/images/neighborhoods/edgewater.jpg',
    link: '/edgewater',
  },
  {
    name: 'Miami Shores',
    location: 'Miami Shores, Florida',
    description:
      'Calles residenciales consolidadas, arquitectura distintiva y encanto de vecindario cerca de la bahía de Biscayne.',
    image: '/images/neighborhoods/miami-shores.jpg',
    link: '/miami-shores',
  },
  {
    name: 'Aventura',
    location: 'Aventura, Florida',
    description:
      'Residencias de lujo frente al agua, comunidades de condominios, compras de primer nivel y comodidad costera.',
    image: '/images/neighborhoods/aventura.jpg',
    link: '/aventura',
  },
  {
    name: 'South Miami',
    location: 'South Miami, Florida',
    description:
      'Calles residenciales arboladas, restaurantes locales y un vibrante centro con fácil acceso al transporte público.',
    image: '/images/neighborhoods/south-miami.jpg',
    link: '/south-miami',
  },
  {
    name: 'Miami Springs',
    location: 'Miami Springs, Florida',
    description:
      'Arquitectura histórica, vecindarios residenciales consolidados y un carácter comunitario distintivo.',
    image: '/images/neighborhoods/miami-springs.jpg',
    link: '/miami-springs',
  },
]

function NeighborhoodsEs() {
  return (
    <div className="bg-white text-luxury-950">
      {/* Page introduction */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
            Explore el Sur de Florida
          </div>
          <div className="gold-divider mx-auto mb-6" />

          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Explore los
            <span className="block text-gradient-gold mt-2">
              Vecindarios de Miami
            </span>
          </h1>

          <p className="text-luxury-600 text-lg leading-relaxed max-w-3xl mx-auto">
            Cada vecindario tiene su propio carácter y sus propias oportunidades
            inmobiliarias. Explore algunas de las comunidades distintivas de Miami y
            descubra cómo Jose Anzola de Compass puede ayudarle a comprar o vender
            una casa.
          </p>
          <p className="text-luxury-400 text-sm italic mt-4">
            Nota: algunas páginas de vecindarios están disponibles, por ahora, solo en inglés.
          </p>
        </div>
      </section>

      {/* Clickable neighborhood photos */}
      <section className="ivory-bg py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={pageLink(neighborhood.link, 'es')}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-luxury-100">
                  <img
                    src={neighborhood.image}
                    alt={`Vecindario ${neighborhood.name} en el área de Miami`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] mb-2 text-white/80">
                      {neighborhood.location}
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold">
                      {neighborhood.name}
                    </h2>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <p className="text-luxury-600 leading-relaxed mb-5">
                    {neighborhood.description}
                  </p>

                  <div className="flex items-center gap-2 text-gold-600 font-semibold text-sm">
                    Explorar Vecindario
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
            Explore Bienes Raíces en los Vecindarios de Miami
          </h2>

          <p className="text-luxury-600 text-lg text-center max-w-3xl mx-auto mb-10">
            Descubra oportunidades inmobiliarias locales e información sobre cómo
            comprar o vender una casa en estas comunidades del área de Miami.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={pageLink(neighborhood.link, 'es')}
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
            ¿Piensa Vender su Casa en Miami?
          </h2>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Vender una casa en Miami-Dade requiere más que simplemente poner una
            propiedad en el mercado. Desde Coral Gables y Doral hasta Miami Shores,
            Shenandoah y South Miami, cada vecindario tiene sus propias condiciones
            de mercado, expectativas de compradores y oportunidades.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Jose Anzola, agente inmobiliario de Compass, ayuda a los propietarios a
            explorar el valor potencial de mercado de su propiedad, comprender la
            competencia local y desarrollar una estrategia de venta personalizada.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-10">
            Ya sea que se prepare para vender una casa de lujo, considere mudarse o
            simplemente se pregunte cuánto podría valer su propiedad en el mercado
            inmobiliario actual de Miami, comience con una valoración personalizada
            de su casa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/seller-valuation"
              className="btn-gold px-8 py-4 rounded-lg text-base"
            >
              Descubra Cuánto Vale mi Casa
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>

            <Link
              to={pageLink('/contact', 'es')}
              className="btn-gold-outline px-8 py-4 rounded-lg text-base"
            >
              Hable con Jose sobre Vender
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
