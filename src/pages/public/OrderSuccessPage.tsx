import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'
import { Link, useParams } from 'react-router-dom'

export function OrderSuccessPage() {
  const { orderNumber } = useParams()

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-ink-100 bg-white p-10 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl">
        ✓
      </div>
      <h1 className="font-display text-2xl font-bold">Thank you!</h1>
      <p className="mt-2 text-ink-500">Your order has been placed successfully.</p>
      {orderNumber && (
        <p className="mt-4 rounded-xl bg-muted px-4 py-3 font-mono text-sm">
          Order #: <strong>{orderNumber}</strong>
        </p>
      )}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link to={ROUTES.products}>
          <Button>Continue Shopping</Button>
        </Link>
        <Link to={ROUTES.home}>
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>
    </div>
  )
}
