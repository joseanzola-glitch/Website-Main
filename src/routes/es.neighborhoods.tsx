
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/es/neighborhoods')({
  component: SpanishNeighborhoodsLayout,
})

function SpanishNeighborhoodsLayout() {
  return <Outlet />
}
