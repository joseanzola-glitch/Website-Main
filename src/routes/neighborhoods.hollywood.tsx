import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/hollywood')({
  head: () => ({
    meta: [
      {
        title: 'Hollywood, FL Real Estate & Homes for Sale | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore Hollywood, Florida real estate. Discover homes, condos, beachfront living and neighborhood features with Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Living in Hollywood, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover Hollywood neighborhoods, coastal living and real estate opportunities in Broward County, Florida.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: HollywoodPage,
})

function HollywoodPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/hollywood.jpg"
            alt="Coastal scenery and residential buildings in Hollywood, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Living in Hollywood, Florida
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Explore a coastal city with established residential
                neighborhoods, a lively beachfront and a variety of
                property options.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Ask About Hollywood
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_1fr] md:items-start">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              About the City
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight md:text-4xl">
              Coastal Living with a Distinct South Florida Character
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Hollywood is a coastal city in Broward County known for its
                beaches, residential communities and mix of urban and
                suburban settings. Its location between Fort Lauderdale and
                Miami makes it an appealing area for people who want access
                to both cities.
              </p>

              <p>
                Hollywood offers a broad range of housing options, from
                single-family homes in established neighborhoods to
                condominiums near the beach and newer residential
                developments. Each area has its own character, amenities
                and property considerations.
              </p>

              <p>
                Hollywood Beach is one of the city's best-known
                destinations, with its beachfront promenade, restaurants
                and oceanfront atmosphere. Inland, residents can explore
                parks, shopping areas, local businesses and quieter
                residential streets.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Hollywood at a Glance
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Location
                </p>
                <p className="mt-1 font-serif text-xl">
                  Hollywood, Florida
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  County
                </p>
                <p className="mt-1 font-serif text-xl">Broward County</p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Residential Options
                </p>
                <p className="mt-1 font-serif text-xl">
                  Homes, Condos & Beachfront Properties
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Lifestyle
                </p>
                <p className="mt-1 font-serif text-xl">
                  Coastal, Urban & Residential
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              Hollywood Real Estate
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Exploring Homes and Properties in Hollywood
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Hollywood's real estate market includes a variety of
              property types and locations. Buyers can compare beachfront
              condominiums, single-family homes and properties in
              established residential communities. Location, building
              condition, amenities and proximity to the coast can all
              influence a property's appeal.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Beachfront Condos
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore condominium options near the ocean, including
                buildings with amenities, water views and convenient beach
                access.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Single-Family Homes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare homes in established neighborhoods with different
                layouts, outdoor spaces and access to local amenities.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Waterfront Properties
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Consider properties along waterways and understand
                property-specific details such as dockage, access and
                waterfront maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
            Local Real Estate Guidance
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            Thinking About Buying or Selling in Hollywood?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Whether you are searching for a home near the beach or preparing
            to sell in one of Hollywood's residential communities,
            understanding the local market can help you make informed
            decisions. Jose Anzola can help you evaluate your options and
            navigate your next real estate move.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/buy"
              className="inline-flex items-center justify-center gap-2 bg-gold-600 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
            >
              Find a Home
              <ArrowRightIcon />
            </Link>

            <Link
              to="/sell"
              className="inline-flex items-center justify-center border border-luxury-950 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-luxury-950 transition-colors hover:bg-luxury-950 hover:text-white"
            >
              Sell Your Property
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-gray-300 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-luxury-950 transition-colors hover:border-gold-600 hover:text-gold-700"
            >
              Contact Jose
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 text-sm">
          <Link
            to="/neighborhoods/broward"
            className="font-semibold text-gold-700 hover:text-gold-800"
          >
            ← Back to Broward Neighborhoods
          </Link>

          <Link
            to="/neighborhoods"
            className="font-semibold text-gold-700 hover:text-gold-800"
          >
            Explore All Neighborhoods
          </Link>
        </div>
      </section>
    </main>
  )
}
