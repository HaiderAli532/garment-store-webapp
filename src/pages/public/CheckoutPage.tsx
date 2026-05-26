import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { config } from '@/constants/config'
import { ROUTES } from '@/constants/routes'
import { useCreateOrder } from '@/hooks/queries/useOrders'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'
import { useToast } from '@/hooks/useToast'
import { checkoutSchema, type CheckoutFormValues } from '@/schemas/checkout.schema'
import { clearCart, selectCartItems, selectCartSubtotal } from '@/store/cartSlice'
import { formatCurrency } from '@/utils/currency'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'

export function CheckoutPage() {
  const items = useAppSelector(selectCartItems)
  const subtotal = useAppSelector(selectCartSubtotal)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const toast = useToast()
  const createOrder = useCreateOrder()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { shipping_country: 'US' },
  })

  if (!items.length) return <Navigate to={ROUTES.cart} replace />

  const shipping = config.defaultShipping
  const total = subtotal + shipping

  const onSubmit = handleSubmit(async (values) => {
    try {
      const order = await createOrder.mutateAsync({
        ...values,
        items: items.map((i) => ({
          product_id: i.productId,
          size: i.size,
          quantity: i.qty,
        })),
      })
      dispatch(clearCart())
      toast.success('Order placed successfully!')
      void navigate(ROUTES.orderSuccess(order.order_number))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Checkout failed')
    }
  })

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <h1 className="font-display text-3xl font-bold">Guest Checkout</h1>
      <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-ink-100 bg-white p-6">
          <h2 className="font-semibold">Contact & Shipping</h2>
          <Input label="Full name" {...register('customer_name')} error={errors.customer_name?.message} />
          <Input label="Email" type="email" {...register('customer_email')} error={errors.customer_email?.message} />
          <Input label="Phone (optional)" {...register('customer_phone')} />
          <Input label="Address line 1" {...register('shipping_line1')} error={errors.shipping_line1?.message} />
          <Input label="Address line 2" {...register('shipping_line2')} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="City" {...register('shipping_city')} error={errors.shipping_city?.message} />
            <Input label="State" {...register('shipping_state')} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Postal code" {...register('shipping_postal_code')} error={errors.shipping_postal_code?.message} />
            <Input label="Country (2-letter)" {...register('shipping_country')} error={errors.shipping_country?.message} />
          </div>
          <Textarea label="Order notes" {...register('notes')} />
        </div>
        <aside className="h-fit space-y-4 rounded-2xl border border-ink-100 bg-white p-6">
          <h2 className="font-semibold">Order Summary</h2>
          <ul className="space-y-2 text-sm">
            {items.map((i) => (
              <li key={`${i.productId}-${i.size}`} className="flex justify-between">
                <span>
                  {i.name} × {i.qty} ({i.size})
                </span>
                <span>{formatCurrency(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-ink-100 pt-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{formatCurrency(shipping)}</span>
            </div>
            <div className="mt-2 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-brand-700">{formatCurrency(total)}</span>
            </div>
          </div>
          <Button type="submit" className="w-full" size="lg" loading={createOrder.isPending}>
            Place Order
          </Button>
        </aside>
      </form>
    </div>
  )
}
