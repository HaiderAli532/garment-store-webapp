import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { config } from '@/constants/config'
import { ROUTES } from '@/constants/routes'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'
import { removeItem, selectCartItems, selectCartSubtotal, updateQty } from '@/store/cartSlice'
import { formatCurrency } from '@/utils/currency'
import { Link } from 'react-router-dom'

export function CartPage() {
  const items = useAppSelector(selectCartItems)
  const subtotal = useAppSelector(selectCartSubtotal)
  const dispatch = useAppDispatch()
  const shipping = items.length ? config.defaultShipping : 0
  const total = subtotal + shipping

  if (!items.length) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Browse our collection and add something you love."
        action={
          <Link to={ROUTES.products}>
            <Button>Shop Now</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHero small overline="Your Cart" title="Almost There!" />

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.size}`}
            className="surface-card flex gap-4"
          >
            <img src={item.image} alt={item.name} className="cart-thumb" loading="lazy" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-ink-500">Size: {item.size}</p>
                </div>
                <p className="font-bold">{formatCurrency(item.price * item.qty)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => dispatch(updateQty({ productId: item.productId, size: item.size, delta: -1 }))}
                >
                  −
                </Button>
                <span className="w-8 text-center text-sm">{item.qty}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => dispatch(updateQty({ productId: item.productId, size: item.size, delta: 1 }))}
                >
                  +
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto text-red-600"
                  onClick={() => dispatch(removeItem({ productId: item.productId, size: item.size }))}
                >
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
        <aside className="surface-card h-fit">
        <h2 className="font-display text-xl font-bold">Order Summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="font-semibold">{formatCurrency(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd className="font-semibold">{formatCurrency(shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-ink-100 pt-2 text-base">
            <dt className="font-semibold">Total</dt>
            <dd className="font-bold text-brand-700">{formatCurrency(total)}</dd>
          </div>
        </dl>
        <Link to={ROUTES.checkout} className="mt-4 block">
          <Button className="w-full" size="lg">
            Proceed to Checkout
          </Button>
        </Link>
      </aside>
      </div>
    </div>
  )
}
