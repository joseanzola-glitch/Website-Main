import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/coral-springs')({
  head: () => ({
    meta: [
      {
        title: 'Coral Springs Real Estate & Homes for Sale | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore Coral Springs, Florida real estate. Discover single-family homes, gated communities, townhomes and local market insights with Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Living in Coral Springs, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover residential neighborhoods, homes and real estate opportunities in Coral Springs, Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: CoralSpringsPage,
})

function CoralSpringsPage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/coral-springs.jpg"
            alt="Tree-lined residential street in Coral Springs, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Living in Coral Springs
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Discover a welcoming South Florida community with
                established neighborhoods, green spaces and a variety of
                residential options.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Ask About Coral Springs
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
              A Residential Community with Parks and Everyday Convenience
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Coral Springs is a residential city in northwestern Broward
                County, known for its planned neighborhoods, parks and
                community-oriented atmosphere. Its layout and range of
                housing options make it an area worth considering for
                buyers looking beyond the more urban parts of South Florida.
              </p>

              <p>
                The city offers a mix of single-family homes, townhomes,
                condominiums and gated communities. Neighborhoods vary in
                home styles, lot sizes, amenities and association
                requirements, giving buyers several options to compare.
              </p>

              <p>
                Residents have access to parks, recreational facilities,
                shopping centers, restaurants and local services. Major
                roads connect Coral Springs with other Broward County
                communities, making location an important factor when
                choosing a home.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Coral Springs at a Glance
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Location
                </p>
                <p className="mt-1 font-serif text-xl">
                  Coral Springs, Florida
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
                  Homes, Townhomes & Condos
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Lifestyle
                </p>
                <p className="mt-1 font-serif text-xl">
                  Suburban & Community-Oriented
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
              Coral Springs Real Estate
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Exploring Homes in Coral Springs
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Coral Springs offers different types of homes and residential
              settings. Buyers can compare property condition, layout,
              outdoor space, community amenities and association costs.
              Looking closely at each neighborhood can help identify the
              right combination of location and property features.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Single-Family Homes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore homes with a range of floor plans, lot sizes,
                outdoor spaces and architectural styles.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Gated Communities
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare communities with shared amenities, controlled
                access and homeowners association requirements.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Townhomes & Condos
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Consider alternative housing options while reviewing
                association fees, building condition, amenities and
                community guidelines.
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
            Thinking About Buying or Selling in Coral Springs?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Whether you are searching for a home in Coral Springs or
            preparing to sell your property, understanding the local
            market and comparing neighborhood features can help you make
            informed decisions. Jose Anzola can help you evaluate your
            options and plan your next real estate move.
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
