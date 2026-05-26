import { StoreFooter } from '@/components/layout/StoreFooter'
import { ROUTES } from '@/constants/routes'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'
import { cn } from '@/lib/cn'
import { setMobileNavOpen } from '@/store/uiSlice'
import { selectCartCount } from '@/store/cartSlice'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const navLinks = [
  { to: ROUTES.home, label: 'Home' },
  { to: ROUTES.products, label: 'Shop' },
  { to: ROUTES.sizeGuide, label: 'Size Guide' },
  { to: ROUTES.cart, label: 'Cart' },
]

export function StoreLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === ROUTES.home
  const cartCount = useAppSelector(selectCartCount)
  const mobileOpen = useAppSelector((s) => s.ui.mobileNavOpen)
  const dispatch = useAppDispatch()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <Link to={ROUTES.home} className="font-display text-xl font-bold text-ink-900">
            Little <span className="text-brand-600">Styles</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn('text-sm font-medium', isActive ? 'text-brand-700' : 'text-ink-700 hover:text-brand-600')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to={ROUTES.cart}
              className="relative rounded-xl bg-muted px-3 py-2 text-sm font-semibold"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="rounded-lg border border-ink-100 px-3 py-2 text-sm md:hidden"
              onClick={() => dispatch(setMobileNavOpen(!mobileOpen))}
              aria-label="Toggle menu"
            >
              Menu
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="border-t border-ink-100 px-4 py-3 md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => dispatch(setMobileNavOpen(false))}
                className="block py-2 text-sm font-medium"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main
        className={cn(
          'mx-auto w-full max-w-7xl flex-1 px-4',
          isHome ? 'pb-12 pt-4 md:pb-16' : 'py-8',
        )}
      >
        <Outlet />
      </main>
      <StoreFooter />
    </div>
  )
}
