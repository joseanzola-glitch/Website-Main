import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/coral-ridge')({
  head: () => ({
    meta: [
      {
        title: 'Coral Ridge Real Estate & Homes for Sale | Fort Lauderdale, FL',
      },
      {
        name: 'description',
        content:
          'Explore Coral Ridge real estate in Fort Lauderdale, Florida. Discover homes, waterfront properties, neighborhood features and local market guidance with Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Living in Coral Ridge, Fort Lauderdale | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover Coral Ridge homes, waterfront living and real estate opportunities in Fort Lauderdale, Florida.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: CoralRidgePage,
})

function CoralRidgePage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/coral-ridge.jpg"
            alt="Residential street with tropical landscaping in Coral Ridge, Fort Lauderdale"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Fort Lauderdale, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Living in Coral Ridge
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Discover a well-established Fort Lauderdale neighborhood
                known for its residential character, waterfront surroundings
                and convenient location.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Ask About Coral Ridge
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
              About the Neighborhood
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight md:text-4xl">
              A Residential Community in the Heart of Fort Lauderdale
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Coral Ridge is an established residential neighborhood in
                Fort Lauderdale, offering a mix of traditional homes,
                updated residences and waterfront properties. Its tree-lined
                streets and varied architectural styles give the area a
                distinct neighborhood feel.
              </p>

              <p>
                The community is especially appealing to buyers interested
                in a residential setting with access to the water. Depending
                on the location, properties may offer canal frontage,
                boating access or proximity to Fort Lauderdale's coastal
                lifestyle.
              </p>

              <p>
                With its location in the greater Fort Lauderdale area,
                Coral Ridge offers access to shopping, dining, recreation
                and the surrounding coastal communities. It is worth
                exploring for buyers comparing different neighborhoods
                and property types in Broward County.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Coral Ridge at a Glance
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Location
                </p>
                <p className="mt-1 font-serif text-xl">
                  Fort Lauderdale, Florida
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
                  Single-Family & Waterfront Homes
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Lifestyle
                </p>
                <p className="mt-1 font-serif text-xl">
                  Residential & Coastal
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
              Coral Ridge Real Estate
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Finding the Right Home in Coral Ridge
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Coral Ridge offers different property styles and settings.
              Buyers may find traditional single-family homes, renovated
              residences and properties along the area's waterways.
              Understanding the differences between locations, property
              features and current market conditions can help narrow your
              search.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Single-Family Homes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore homes with different architectural styles, layouts,
                outdoor spaces and renovation levels.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Waterfront Properties
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare waterfront locations and understand property-specific
                features such as canal access, dockage and boating
                considerations.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Updated Residences
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Consider renovated and move-in-ready properties alongside
                homes that may offer opportunities for customization.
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
            Thinking About Buying or Selling in Coral Ridge?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Whether you are searching for a home in Coral Ridge or preparing
            to sell your property, understanding the local market is an
            important first step. Jose Anzola can help you evaluate your
            options and navigate your next real estate decision.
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
