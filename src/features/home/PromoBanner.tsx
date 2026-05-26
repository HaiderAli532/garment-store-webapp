import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'
import { Link } from 'react-router-dom'

export function PromoBanner() {
  return (
    <section className="promo-banner" aria-label="Summer sale promotion">
      <div>
        <p className="promo-overline">Limited Time</p>
        <h2 className="font-display mt-1 text-2xl font-bold text-ink-900 md:text-3xl">
          Summer Sale Up to 40% Off
        </h2>
        <p className="mt-2 max-w-lg text-sm text-ink-500">
          Refresh their wardrobe with premium picks for every season.
        </p>
      </div>
      <Link to={ROUTES.products} className="shrink-0">
        <Button variant="secondary">Explore Deals</Button>
      </Link>
    </section>
  )
}
