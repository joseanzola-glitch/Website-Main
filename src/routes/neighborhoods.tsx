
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

function Neighborhoods() {
  return (
    <div className="bg-white text-luxury-950">
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Explore South Florida
          </div>

          <div className="gold-divider mx-auto mb-6" />

          <h1 className="mb-6 font-serif text-4xl font-bold md:text-6xl">
            Discover South Florida
            <span className="mt-2 block text-gradient-gold">
              Neighborhoods
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-luxury-600">
            Every community has its own character, lifestyle, and real
            estate opportunities. Whether you are looking for a
            waterfront home, a vibrant urban neighborhood, or a
            quiet residential community, explore the areas that make
            South Florida a special place to call home.
          </p>
        </div>
      </section>

      <section className="ivory-bg px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Find Your Community
            </div>

            <h2 className="mb-5 font-serif text-3xl font-bold md:text-4xl">
              Explore Neighborhoods by County
            </h2>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-luxury-600">
              Choose a county to discover its neighborhoods,
              explore local real estate, and learn more about
              the communities throughout South Florida.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Link
              to="/neighborhoods/miami-dade"
              className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-luxury-100">
                <img
                  src="/images/neighborhoods/coral-gables.jpg"
                  alt="Beautiful residential neighborhood with tropical landscaping in Coral Gables, Miami-Dade County"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/80">
                    11 Neighborhoods
                  </p>

                  <h3 className="font-serif text-3xl font-bold md:text-4xl">
                    Miami-Dade County
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="mb-3 font-serif text-2xl font-bold">
                  Explore Miami-Dade
                </h3>

                <p className="mb-6 leading-relaxed text-luxury-600">
                  Discover the diverse communities of Miami-Dade,
                  from historic residential neighborhoods and
                  waterfront properties to luxury homes and modern
                  condominium living.
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-gold-600">
                  Explore Miami-Dade County
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            <Link
              to="/neighborhoods/broward"
              className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-luxury-100">
                <img
                  src="/images/neighborhoods/coral-ridge.jpg"
                  alt="Residential neighborhood in Coral Ridge, Broward County, Florida"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/80">
                    7 Neighborhoods
                  </p>

                  <h3 className="font-serif text-3xl font-bold md:text-4xl">
                    Broward County
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="mb-3 font-serif text-2xl font-bold">
                  Explore Broward
                </h3>

                <p className="mb-6 leading-relaxed text-luxury-600">
                  Explore Broward County communities, from
                  waterfront living and coastal neighborhoods
                  to established residential areas and
                  family-friendly communities.
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-gold-600">
                  Explore Broward County
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="gold-divider mx-auto mb-6" />

          <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl">
            Find the Right South Florida Neighborhood
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-luxury-600">
            Choosing the right neighborhood is an important part
            of finding the right home. Location, property values,
            lifestyle, and local market conditions can all play
            a role in your real estate decisions.
          </p>

          <p className="mb-10 text-lg leading-relaxed text-luxury-600">
            Jose Anzola of Compass helps buyers and sellers
            navigate the South Florida real estate market with
            local knowledge, personalized guidance, and a
            strategy tailored to their goals.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/buy"
              className="btn-gold rounded-lg px-8 py-4 text-base"
            >
              Explore Buying Opportunities
              <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Link>

            <Link
              to="/sell"
              className="btn-gold-outline rounded-lg px-8 py-4 text-base"
            >
              Thinking About Selling?
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
