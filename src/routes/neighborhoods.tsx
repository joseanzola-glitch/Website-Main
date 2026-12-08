
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods')({
  component: Neighborhoods,
  head: () => ({
    meta: [
      {
        title: 'South Florida Neighborhoods & Real Estate | Jose Anzola, Compass',
      },
      {
        name: 'description',
        content:
          'Explore South Florida real estate and discover neighborhoods in Miami-Dade and Broward County. Find local homes, community information, and real estate opportunities with Jose Anzola of Compass.',
      },
      {
        property: 'og:title',
        content: 'Explore South Florida Neighborhoods | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover distinctive neighborhoods throughout Miami-Dade and Broward County. Explore South Florida real estate with Jose Anzola of Compass.',
      },
    ],
  }),
})

const counties = [
  {
    name: 'Miami-Dade County',
    subtitle: 'Explore Miami-Dade',
    description:
      'Discover the diverse communities of Miami-Dade, from historic residential neighborhoods and waterfront properties to luxury homes and modern condominium living.',
    image: '/images/neighborhoods/coral-gables.jpg',
    imageAlt:
      'Beautiful residential neighborhood with tropical landscaping in Coral Gables, Miami-Dade County',
    neighborhoods: '11 Neighborhoods',
    link: '/neighborhoods/miami-dade',
  },
  {
    name: 'Broward County',
    subtitle: 'Explore Broward',
    description:
      'Explore Broward County communities, from waterfront living and coastal neighborhoods to established residential areas and family-friendly communities.',
    image: '/images/neighborhoods/coral-ridge.jpg',
    imageAlt:
      'Residential neighborhood in Coral Ridge, Broward County, Florida',
    neighborhoods: '7 Neighborhoods',
    link: '/neighborhoods/broward',
  },
]

function Neighborhoods() {
  return (
    <div className="bg-white text-luxury-950">

      {/* Page Introduction */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
            Explore South Florida
          </div>

          <div className="gold-divider mx-auto mb-6" />

          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Discover South Florida
            <span className="block text-gradient-gold mt-2">
              Neighborhoods
            </span>
          </h1>

          <p className="text-luxury-600 text-lg leading-relaxed max-w-3xl mx-auto">
            Every community has its own character, lifestyle, and real
            estate opportunities. Whether you are looking for a
            waterfront home, a vibrant urban neighborhood, or a
            quiet residential community, explore the areas that make
            South Florida a special place to call home.
          </p>

        </div>
      </section>

      {/* County Selection */}
      <section className="ivory-bg py-16 md:py-24 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <div className="text-gold-600 font-semibold uppercase tracking-[0.2em] text-xs mb-4">
              Find Your Community
            </div>

            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">
              Explore Neighborhoods by County
            </h2>

            <p className="text-luxury-600 text-lg leading-relaxed max-w-2xl mx-auto">
              Choose a county to discover its neighborhoods,
              explore local real estate, and learn more about
              the communities throughout South Florida.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {counties.map((county) => (
              <Link
                key={county.name}
                to={county.link as any}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >

                {/* County Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-luxury-100">

                  <img
                    src={county.image}
                    alt={county.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">

                    <p className="text-xs uppercase tracking-[0.2em] mb-2 text-white/80">
                      {county.neighborhoods}
                    </p>

                    <h3 className="font-serif text-3xl md:text-4xl font-bold">
                      {county.name}
                    </h3>

                  </div>

                </div>

                {/* County Information */}
                <div className="p-6 md:p-8">

                  <h3 className="font-serif text-2xl font-bold mb-3">
                    {county.subtitle}
                  </h3>

                  <p className="text-luxury-600 leading-relaxed mb-6">
                    {county.description}
                  </p>

                  <div className="flex items-center gap-2 text-gold-600 font-semibold text-sm">

                    Explore {county.name}

                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />

                  </div>

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* Real Estate Introduction */}
      <section className="py-16 md:py-20 px-6 bg-white">

        <div className="max-w-4xl mx-auto text-center">

          <div className="gold-divider mx-auto mb-6" />

          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Find the Right South Florida Neighborhood
          </h2>

          <p className="text-luxury-600 text-lg leading-relaxed mb-6">
            Choosing the right neighborhood is an important part
            of finding the right home. Location, property values,
            lifestyle, and local market conditions can all play
            a role in your real estate decisions.
          </p>

          <p className="text-luxury-600 text-lg leading-relaxed mb-10">
            Jose Anzola of Compass helps buyers and sellers
            navigate the South Florida real estate market with
            local knowledge, personalized guidance, and a
            strategy tailored to their goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <Link
              to="/buy"
              className="btn-gold px-8 py-4 rounded-lg text-base"
            >
              Explore Buying Opportunities
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>

            <Link
              to="/sell"
              className="btn-gold-outline px-8 py-4 rounded-lg text-base"
            >
              Thinking About Selling?
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}
