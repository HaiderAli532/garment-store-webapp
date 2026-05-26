import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/queries/useAuth'
import { cn } from '@/lib/cn'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

const links = [
  { to: ROUTES.admin.dashboard, label: 'Dashboard', end: true },
  { to: ROUTES.admin.categories, label: 'Categories' },
  { to: ROUTES.admin.products, label: 'Products' },
  { to: ROUTES.admin.orders, label: 'Orders' },
]

export function AdminLayout() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-ink-50 lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-r border-ink-100 bg-white p-4 lg:min-h-screen">
        <Link to={ROUTES.admin.dashboard} className="font-display text-lg font-bold">
          Admin Panel
        </Link>
        <p className="mt-1 text-xs text-ink-500">{user?.email}</p>
        <nav className="mt-6 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3 py-2 text-sm font-medium',
                  isActive ? 'bg-brand-100 text-brand-700' : 'text-ink-700 hover:bg-muted',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-6 space-y-2">
          <Link to={ROUTES.home} className="block text-sm text-ink-500 hover:text-brand-600">
            ← View store
          </Link>
          <Button variant="outline" size="sm" className="w-full" onClick={signOut}>
            Logout
          </Button>
        </div>
      </aside>
      <main className="p-4 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
