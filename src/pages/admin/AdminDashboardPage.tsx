import { ROUTES } from '@/constants/routes'
import { Link } from 'react-router-dom'

const cards = [
  { title: 'Categories', desc: 'Manage nested category tree', to: ROUTES.admin.categories },
  { title: 'Products', desc: 'Create and edit catalog items', to: ROUTES.admin.products },
  { title: 'Orders', desc: 'Review and update order status', to: ROUTES.admin.orders },
]

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="rounded-2xl border border-ink-100 bg-white p-6 transition hover:border-brand-500 hover:shadow-md"
          >
            <h2 className="font-semibold">{card.title}</h2>
            <p className="mt-1 text-sm text-ink-500">{card.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
