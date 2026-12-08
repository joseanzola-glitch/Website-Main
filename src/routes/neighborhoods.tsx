
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/neighborhoods')({
  component: NeighborhoodsLayout,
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

function NeighborhoodsLayout() {
  return <Outlet />
}
