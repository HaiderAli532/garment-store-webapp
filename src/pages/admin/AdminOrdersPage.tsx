import { DataTable, type Column } from '@/components/common/DataTable'
import { Pagination } from '@/components/ui/Pagination'
import { Select } from '@/components/ui/Select'
import { ROUTES } from '@/constants/routes'
import { useAdminOrders } from '@/hooks/queries/useOrders'
import type { Order, OrderStatus } from '@/types/order'
import { formatCurrency } from '@/utils/currency'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const statusLabel: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  fulfilled: 'Delivered',
}

export function AdminOrdersPage() {
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<OrderStatus | ''>('')
  const { data, isLoading } = useAdminOrders({
    page,
    page_size: 10,
    status: status || undefined,
  })

  const columns: Column<Order>[] = [
    { key: 'order_number', header: 'Order #', render: (r) => r.order_number },
    { key: 'customer', header: 'Customer', render: (r) => r.customer_name },
    { key: 'total', header: 'Total', render: (r) => formatCurrency(r.total) },
    { key: 'status', header: 'Status', render: (r) => statusLabel[r.status] },
    {
      key: 'actions',
      header: '',
      render: (r) => (
        <Link to={ROUTES.admin.orderDetail(r.id)} className="text-sm font-semibold text-brand-700">
          View
        </Link>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Orders</h1>
      <Select
        label="Filter by status"
        value={status}
        onChange={(e) => {
          setStatus(e.target.value as OrderStatus | '')
          setPage(1)
        }}
        options={[
          { value: '', label: 'All' },
          { value: 'pending', label: 'Pending' },
          { value: 'confirmed', label: 'Confirmed' },
          { value: 'fulfilled', label: 'Delivered' },
          { value: 'cancelled', label: 'Cancelled' },
        ]}
        className="max-w-xs"
      />
      {isLoading ? (
        <p className="text-sm text-ink-500">Loading...</p>
      ) : (
        <>
          <DataTable columns={columns} data={data?.items ?? []} keyExtractor={(r) => r.id} emptyMessage="No orders yet" />
          {data && <Pagination page={data.page} pages={data.pages} onPageChange={setPage} />}
        </>
      )}
    </div>
  )
}
