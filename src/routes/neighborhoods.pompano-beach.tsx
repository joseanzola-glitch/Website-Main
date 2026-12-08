
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/pompano-beach')({
  head: () => ({
    meta: [
      {
        title: 'Pompano Beach Real Estate & Homes for Sale | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore Pompano Beach, Florida real estate. Discover oceanfront condos, waterfront homes, single-family properties and more with Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Living in Pompano Beach, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover coastal living, neighborhoods and real estate opportunities in Pompano Beach, Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: PompanoBeachPage,
})

function PompanoBeachPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/pompano-beach.jpg"
            alt="Coastal scenery in Pompano Beach, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Living in Pompano Beach
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Discover a coastal South Florida city with waterfront
                neighborhoods, beachside living and a variety of homes
                and condominiums.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Ask About Pompano Beach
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
              Coastal Living with Waterfront and Neighborhood Options
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Pompano Beach is a coastal city in Broward County, offering
                a mix of beachside attractions, waterfront areas and
                established residential neighborhoods. Its location along
                the Atlantic coast makes it an appealing area for people
                exploring different ways to enjoy South Florida living.
              </p>

              <p>
                The local housing market includes oceanfront and
                Intracoastal condominiums, waterfront homes, single-family
                residences, townhomes and other property types. Options
                can vary significantly depending on proximity to the
                beach, water access, building amenities and neighborhood.
              </p>

              <p>
                The city also offers access to beaches, marinas, parks,
                restaurants and shopping. Buyers considering Pompano
                Beach should compare not only the property itself but
                also its location, building condition, insurance
                considerations and any applicable association costs.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Pompano Beach at a Glance
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Location
                </p>
                <p className="mt-1 font-serif text-xl">
                  Pompano Beach, Florida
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
                  Waterfront Homes & Condos
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Lifestyle
                </p>
                <p className="mt-1 font-serif text-xl">
                  Coastal & Waterfront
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
              Pompano Beach Real Estate
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Exploring Homes in Pompano Beach
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              From properties near the ocean to homes along the
              Intracoastal Waterway and inland residential communities,
              Pompano Beach offers several types of real estate to explore.
              Location, property features and ongoing ownership costs are
              important factors when comparing options.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Oceanfront Condominiums
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore condominium living near the Atlantic Ocean, with
                attention to building amenities, association fees and
                property condition.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Waterfront Homes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Consider properties near canals and the Intracoastal
                Waterway, comparing waterfront features, access and
                maintenance requirements.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Residential Neighborhoods
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Discover single-family homes, townhomes and other
                residential options throughout the city's neighborhoods.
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
            Thinking About Buying or Selling in Pompano Beach?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Whether you are looking for a waterfront property, a
            condominium near the beach or a home in an established
            neighborhood, understanding the local market can help you
            make a more informed decision. Jose Anzola can help you
            evaluate your options or prepare your property for sale.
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
