import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/hallandale-beach')({
  head: () => ({
    meta: [
      {
        title: 'Hallandale Beach Real Estate & Homes for Sale | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore Hallandale Beach, Florida real estate. Discover beachfront condos, waterfront homes, residential communities and local market guidance with Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Living in Hallandale Beach, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover coastal living, residential communities and real estate opportunities in Hallandale Beach, Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: HallandaleBeachPage,
})

function HallandaleBeachPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/hallandale-beach.jpg"
            alt="Coastal residential buildings and tropical scenery in Hallandale Beach, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Living in Hallandale Beach
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Discover a South Florida coastal community with waterfront
                residences, convenient amenities and access to the beach.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Ask About Hallandale Beach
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
              Coastal Convenience and a Variety of Residential Options
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Hallandale Beach is a coastal city in southern Broward
                County, close to the Miami-Dade County line. Its location
                offers convenient access to nearby communities, beaches,
                shopping, dining and major South Florida destinations.
              </p>

              <p>
                The city's housing options include oceanfront condominiums,
                waterfront residences, single-family homes and established
                residential communities. Buyers can explore different
                property styles depending on their preferences, lifestyle
                and budget.
              </p>

              <p>
                Hallandale Beach also offers access to outdoor recreation
                and coastal attractions. Its combination of residential
                areas, local amenities and proximity to both Miami and
                Fort Lauderdale makes it an interesting option for buyers
                exploring South Florida.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Hallandale Beach at a Glance
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Location
                </p>
                <p className="mt-1 font-serif text-xl">
                  Hallandale Beach, Florida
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
                  Condos, Homes & Waterfront Properties
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Lifestyle
                </p>
                <p className="mt-1 font-serif text-xl">
                  Coastal & Convenient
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
              Hallandale Beach Real Estate
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Exploring Properties in Hallandale Beach
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Hallandale Beach offers a mix of coastal and residential
              properties. Buyers should compare building conditions,
              association requirements, amenities, location and property
              features when evaluating their options. For waterfront homes,
              details such as access, dockage and maintenance may also be
              important considerations.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Oceanfront Condos
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore condominium buildings near the beach, with
                different floor plans, amenities, views and association
                requirements.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Waterfront Homes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare waterfront properties and review details such as
                canal access, dockage, seawalls and other property-specific
                features.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Residential Communities
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Consider homes in established residential areas, with
                convenient access to shopping, dining and local services.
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
            Thinking About Buying or Selling in Hallandale Beach?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Whether you are considering a condominium near the ocean,
            looking for a waterfront home or preparing to sell your
            property, local market knowledge can help you make informed
            decisions. Jose Anzola can help you evaluate your options and
            plan your next real estate move.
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
