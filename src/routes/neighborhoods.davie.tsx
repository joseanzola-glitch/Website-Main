
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '../components/Icons'

export const Route = createFileRoute('/neighborhoods/davie')({
  head: () => ({
    meta: [
      {
        title: 'Davie FL Real Estate & Homes for Sale | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Explore Davie, Florida real estate. Discover single-family homes, spacious properties, townhomes and equestrian communities with Jose Anzola, Compass.',
      },
      {
        property: 'og:title',
        content: 'Living in Davie, Florida | Jose Anzola',
      },
      {
        property: 'og:description',
        content:
          'Discover residential neighborhoods, larger properties and real estate opportunities in Davie, Broward County.',
      },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: DaviePage,
})

function DaviePage() {
  return (
    <main className="bg-white text-luxury-950">
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden md:h-[560px]">
          <img
            src="/images/neighborhoods/davie.jpg"
            alt="Green residential landscape in Davie, Florida"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

          <div className="absolute inset-0 flex items-center px-6">
            <div className="mx-auto w-full max-w-6xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Broward County, Florida
              </p>

              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
                Living in Davie
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Discover a distinctive South Florida community with
                spacious properties, green surroundings and a blend of
                suburban and rural character.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 border border-gold-400 bg-gold-600 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-gold-700"
              >
                Ask About Davie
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
              About the Town
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight md:text-4xl">
              A Different Side of South Florida Living
            </h2>

            <div className="space-y-5 text-sm leading-8 text-gray-600 md:text-base">
              <p>
                Davie is a town in western Broward County with a character
                that differs from many of South Florida's more densely
                developed communities. Known for its green spaces,
                distinctive Western-themed touches and equestrian
                heritage, Davie offers a mix of suburban neighborhoods
                and properties with a more spacious setting.
              </p>

              <p>
                Housing options include single-family homes, townhomes,
                condominiums and larger properties. Some areas feature
                larger lots, open spaces or equestrian-oriented
                properties, while others offer more traditional
                residential communities.
              </p>

              <p>
                Davie's location provides access to shopping, dining,
                parks, educational institutions and major roadways
                connecting different parts of Broward County. Buyers
                should compare neighborhood locations, property
                features, lot characteristics and any applicable
                community restrictions.
              </p>
            </div>
          </div>

          <div className="bg-ivory-50 p-8 md:p-9">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Davie at a Glance
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Location
                </p>
                <p className="mt-1 font-serif text-xl">
                  Davie, Florida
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
                  Homes & Larger Properties
                </p>
              </div>

              <div className="h-px bg-gray-200" />

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Lifestyle
                </p>
                <p className="mt-1 font-serif text-xl">
                  Suburban & Equestrian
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
              Davie Real Estate
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Exploring Homes in Davie
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              Davie offers a range of property types, from traditional
              neighborhood homes to residences with larger lots and
              additional outdoor space. Understanding the differences
              between communities can help buyers find a property that
              fits their needs and preferences.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Single-Family Homes
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Explore homes in established neighborhoods with
                different layouts, lot sizes, architectural styles and
                outdoor features.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Larger Properties
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Consider properties with additional land, outdoor space
                or features suited to buyers seeking a less densely
                developed setting.
              </p>
            </div>

            <div className="bg-white p-7">
              <h3 className="mb-4 font-serif text-xl">
                Townhomes & Condos
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                Compare lower-maintenance housing options while
                reviewing community amenities, association fees and
                property requirements.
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
            Thinking About Buying or Selling in Davie?
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
            Whether you are searching for a home with more outdoor space,
            exploring an established neighborhood or preparing to sell
            your property, local market knowledge can help you make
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
