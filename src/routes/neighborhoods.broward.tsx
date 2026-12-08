
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/broward')({
  component: BrowardNeighborhoods,
  head: () => ({
    meta: [
      {
        title: 'Broward County Neighborhoods & Real Estate | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore Broward County neighborhoods, local real estate, and homes for sale. Discover Coral Ridge, Hollywood, Hallandale Beach, Pembroke Pines, Coral Springs, Pompano Beach, and Davie with Jose Anzola of Compass.',
      },
      {
        property: 'og:title',
        content: 'Broward County Neighborhoods & Real Estate | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover seven distinctive Broward County communities and explore local real estate opportunities with Jose Anzola of Compass.',
      },
    ],
  }),
})

const neighborhoods = [
  {
    name: 'Coral Ridge',
    location: 'Fort Lauderdale, Florida',
    description:
      'Discover an established residential community known for its waterfront homes, tree-lined streets, and convenient access to Fort Lauderdale beaches, shopping, and dining.',
    image: '/images/neighborhoods/coral-ridge.jpg',
    link: '/neighborhoods/coral-ridge',
  },
  {
    name: 'Hollywood',
    location: 'Hollywood, Florida',
    description:
      'Explore a diverse coastal community featuring beautiful residential neighborhoods, waterfront properties, the famous Hollywood Beach Broadwalk, and a vibrant local lifestyle.',
    image: '/images/neighborhoods/hollywood.jpg',
    link: '/neighborhoods/hollywood',
  },
  {
    name: 'Hallandale Beach',
    location: 'Hallandale Beach, Florida',
    description:
      'Experience coastal living with waterfront condominiums, residential communities, nearby beaches, shopping, dining, and convenient access to South Florida.',
    image: '/images/neighborhoods/hallandale-beach.jpg',
    link: '/neighborhoods/hallandale-beach',
  },
  {
    name: 'Pembroke Pines',
    location: 'Pembroke Pines, Florida',
    description:
      'Explore established residential communities, single-family homes, parks, shopping, and a variety of neighborhoods offering a suburban South Florida lifestyle.',
    image: '/images/neighborhoods/pembroke-pines.jpg',
    link: '/neighborhoods/pembroke-pines',
  },
  {
    name: 'Coral Springs',
    location: 'Coral Springs, Florida',
    description:
      'Discover a well-established residential city with beautiful homes, landscaped streets, parks, recreational spaces, and a welcoming community atmosphere.',
    image: '/images/neighborhoods/coral-springs.jpg',
    link: '/neighborhoods/coral-springs',
  },
  {
    name: 'Pompano Beach',
    location: 'Pompano Beach, Florida',
    description:
      'Enjoy coastal living, waterfront residences, boating opportunities, beautiful beaches, and a growing dining and entertainment scene.',
    image: '/images/neighborhoods/pompano-beach.jpg',
    link: '/neighborhoods/pompano-beach',
  },
  {
    name: 'Davie',
    location: 'Davie, Florida',
    description:
      'Experience a distinctive South Florida community with spacious properties, equestrian influences, green spaces, and a blend of suburban and rural character.',
    image: '/images/neighborhoods/davie.jpg',
    link: '/neighborhoods/davie',
  },
]

function BrowardNeighborhoods() {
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
            Explore Broward County
            <span className="block text-gradient-gold mt-2">
              Neighborhoods
            </span>
          </h1>

          <p className="text-luxury-600 text-lg leading-relaxed max-w-3xl mx-auto">
            From waterfront homes and coastal communities to
            established residential neighborhoods and spacious
            suburban properties, Broward County offers a variety
            of lifestyles and real estate opportunities.
            Discover the communities that make Broward a
            wonderful place to call home.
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

            <Link
              to="/neighborhoods/miami-dade"
              className="bg-white border border-gold-600 text-gold-600 rounded-lg py-4 px-3 text-center font-semibold hover:bg-gold-50 transition-colors"
            >
              Miami-Dade County
              <ArrowRightIcon className="inline w-4 h-4 ml-2" />
            </Link>

            <div className="bg-gold-600 text-white rounded-lg py-4 px-3 text-center font-semibold shadow-md">
              Broward County
            </div>

          </div>

        </div>
      </section>

      {/* Neighborhood Cards */}
      <section className="ivory-bg py-16 md:py-24 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">
              Discover Broward Communities
            </h2>

            <p className="text-luxury-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Explore seven distinctive Broward County
              communities, each offering its own residential
              character, lifestyle, and real estate opportunities.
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
                    alt={`${neighborhood.name} neighborhood in Broward County, Florida`}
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
            Broward County Real Estate Directory
          </h2>

          <p className="text-luxury-600 text-lg text-center max-w-3xl mx-auto mb-10">
            Learn more about local real estate markets and
            opportunities for buying or selling a home in
            these Broward County communities.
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
            Thinking About Selling Your Home in Broward County?
          </h2>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Every Broward community has its own real estate
            characteristics, buyer expectations, and market
            opportunities. Understanding the local market
            is an important part of preparing your home for sale.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-10">
            Jose Anzola of Compass helps homeowners evaluate
            their property's potential market value, understand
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
