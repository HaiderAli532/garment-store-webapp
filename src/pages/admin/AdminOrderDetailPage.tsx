import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { useAdminOrder, useUpdateOrderStatus } from '@/hooks/queries/useOrders'
import { useToast } from '@/hooks/useToast'
import type { OrderStatus } from '@/types/order'
import { formatCurrency } from '@/utils/currency'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export function AdminOrderDetailPage() {
  const { id = '' } = useParams()
  const { data: order, isLoading } = useAdminOrder(id)
  const updateStatus = useUpdateOrderStatus()
  const toast = useToast()
  const [status, setStatus] = useState<OrderStatus>('pending')

  useEffect(() => {
    if (order) setStatus(order.status)
  }, [order])

  if (isLoading) return <p className="text-sm text-ink-500">Loading...</p>
  if (!order) return <p>Order not found</p>

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Order {order.order_number}</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-ink-100 bg-white p-6">
          <h2 className="font-semibold">Customer</h2>
          <p className="mt-2 text-sm">{order.customer_name}</p>
          <p className="text-sm text-ink-500">{order.customer_email}</p>
          <p className="mt-4 text-sm">
            {order.shipping_line1}
            {order.shipping_line2 && <>, {order.shipping_line2}</>}
            <br />
            {order.shipping_city}, {order.shipping_state} {order.shipping_postal_code}
          </p>
        </section>
        <section className="rounded-2xl border border-ink-100 bg-white p-6">
          <Select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as OrderStatus)}
            options={[
              { value: 'pending', label: 'Pending' },
              { value: 'confirmed', label: 'Confirmed' },
              { value: 'fulfilled', label: 'Delivered' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
          />
          <Button
            className="mt-3"
            onClick={async () => {
              try {
                await updateStatus.mutateAsync({ id: order.id, status })
                toast.success('Status updated')
              } catch (e) {
                toast.error(e instanceof Error ? e.message : 'Update failed')
              }
            }}
            loading={updateStatus.isPending}
          >
            Update Status
          </Button>
          <p className="mt-4 text-lg font-bold">Total: {formatCurrency(order.total)}</p>
        </section>
      </div>
      <section className="rounded-2xl border border-ink-100 bg-white p-6">
        <h2 className="mb-4 font-semibold">Items</h2>
        <ul className="space-y-3">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between text-sm">
              <span>
                {item.product_name} — {item.size} × {item.quantity}
              </span>
              <span className="font-semibold">{formatCurrency(item.line_total)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
