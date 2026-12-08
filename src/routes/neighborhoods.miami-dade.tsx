
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/miami-dade')({
  component: MiamiDadeNeighborhoods,
  head: () => ({
    meta: [
      {
        title: 'Miami-Dade Neighborhoods & Real Estate | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore 11 Miami-Dade neighborhoods, local real estate, and home values. Discover Coral Gables, Doral, Miami Shores, Shenandoah, and more with Jose Anzola of Compass.',
      },
      {
        property: 'og:title',
        content: 'Miami-Dade Neighborhoods & Real Estate | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover 11 distinctive Miami-Dade communities and explore local real estate opportunities with Jose Anzola of Compass.',
      },
    ],
  }),
})

const neighborhoods = [
  {
    name: 'Shenandoah',
    location: 'Miami, Florida',
    description:
      'Historic character, established residential streets, and distinctive Miami homes.',
    image: '/images/neighborhoods/shenandoah.jpg',
    link: '/shenandoah',
  },
  {
    name: 'The Roads',
    location: 'Miami, Florida',
    description:
      'Tree-lined streets and residential living near Brickell and Downtown Miami.',
    image: '/images/neighborhoods/the-roads.jpg',
    link: '/the-roads',
  },
  {
    name: 'Silver Bluff',
    location: 'Miami, Florida',
    description:
      'An established residential community near Coral Way and Coconut Grove.',
    image: '/images/neighborhoods/silver-bluff.jpg',
    link: '/silver-bluff',
  },
  {
    name: 'Coral Gables',
    location: 'Coral Gables, Florida',
    description:
      'Mediterranean-inspired architecture, beautiful streets, and distinctive homes.',
    image: '/images/neighborhoods/coral-gables.jpg',
    link: '/coral-gables',
  },
  {
    name: 'Doral',
    location: 'Doral, Florida',
    description:
      'Modern residential communities, beautiful parks, shopping, dining, and a dynamic Miami-Dade lifestyle.',
    image: '/images/neighborhoods/doral.jpg',
    link: '/doral',
  },
  {
    name: 'Buena Vista',
    location: 'Miami, Florida',
    description:
      'Historic homes, tree-lined streets, and residential charm near the Miami Design District.',
    image: '/images/neighborhoods/buena-vista.jpg',
    link: '/buena-vista',
  },
  {
    name: 'Edgewater',
    location: 'Miami, Florida',
    description:
      'Waterfront condominiums, Biscayne Bay views, and contemporary urban living near Downtown Miami.',
    image: '/images/neighborhoods/edgewater.jpg',
    link: '/edgewater',
  },
  {
    name: 'Miami Shores',
    location: 'Miami Shores, Florida',
    description:
      'Established residential streets, distinctive architecture, and neighborhood charm near Biscayne Bay.',
    image: '/images/neighborhoods/miami-shores.jpg',
    link: '/miami-shores',
  },
  {
    name: 'Aventura',
    location: 'Aventura, Florida',
    description:
      'Luxury waterfront residences, condominium communities, premier shopping, and coastal convenience.',
    image: '/images/neighborhoods/aventura.jpg',
    link: '/aventura',
  },
  {
    name: 'South Miami',
    location: 'South Miami, Florida',
    description:
      'Tree-lined residential streets, local restaurants, and a vibrant downtown with convenient transit access.',
    image: '/images/neighborhoods/south-miami.jpg',
    link: '/south-miami',
  },
  {
    name: 'Miami Springs',
    location: 'Miami Springs, Florida',
    description:
      'Historic architecture, established residential neighborhoods, and distinctive community character.',
    image: '/images/neighborhoods/miami-springs.jpg',
    link: '/miami-springs',
  },
]

function MiamiDadeNeighborhoods() {
  return (
    <div className="bg-white text-luxury-950">

      {/* Page Introduction */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
            Explore South Florida
          </div>

          <div className="gold-divider mx-auto mb-6" />

          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Explore Miami-Dade
            <span className="block text-gradient-gold mt-2">
              Neighborhoods
            </span>
          </h1>

          <p className="text-luxury-600 text-lg leading-relaxed max-w-3xl mx-auto">
            From historic residential communities and tree-lined
            streets to waterfront properties and luxury homes,
            Miami-Dade offers a wide variety of neighborhoods
            and lifestyles. Discover the communities and explore
            local real estate opportunities throughout the county.
          </p>

        </div>
      </section>

      {/* County Switcher */}
      <section className="px-6 pb-12">
        <div className="max-w-3xl mx-auto">

          <p className="text-center text-xs uppercase tracking-[0.2em] text-luxury-500 font-semibold mb-5">
            Explore Neighborhoods By County
          </p>

          <div className="grid grid-cols-2 gap-3 max-w-xl mx-auto">

            <div className="bg-gold-600 text-white rounded-lg py-4 px-3 text-center font-semibold shadow-md">
              Miami-Dade County
            </div>

            <Link
              to="/neighborhoods/broward"
              className="bg-white border border-gold-600 text-gold-600 rounded-lg py-4 px-3 text-center font-semibold hover:bg-gold-50 transition-colors"
            >
              Broward County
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
              Discover Miami-Dade Communities
            </h2>

            <p className="text-luxury-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Explore 11 distinctive communities, each offering
              its own residential character, lifestyle, and
              real estate opportunities.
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
                    alt={`${neighborhood.name} neighborhood in Miami-Dade County, Florida`}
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
                    Explore Neighborhood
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
            Miami-Dade Real Estate Directory
          </h2>

          <p className="text-luxury-600 text-lg text-center max-w-3xl mx-auto mb-10">
            Learn more about local real estate markets and
            opportunities for buying or selling a home in
            these Miami-Dade communities.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

            {neighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.name}
                to={neighborhood.link as any}
                className="text-gold-600 font-semibold hover:underline py-2"
              >
                {neighborhood.name} Real Estate →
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
            Thinking About Selling Your Home in Miami-Dade?
          </h2>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Selling a home in Miami-Dade requires more than
            simply putting a property on the market. Each
            neighborhood has its own market conditions,
            buyer expectations, and opportunities.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-10">
            Jose Anzola of Compass helps homeowners understand
            their property's potential market value, evaluate
            local competition, and develop a personalized
            selling strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <Link
              to="/seller-valuation"
              className="btn-gold px-8 py-4 rounded-lg text-base"
            >
              Find Out What My Home Is Worth
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>

            <Link
              to="/contact"
              className="btn-gold-outline px-8 py-4 rounded-lg text-base"
            >
              Speak With Jose About Selling
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}
