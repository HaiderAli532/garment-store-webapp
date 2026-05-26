import { DataTable, type Column } from '@/components/common/DataTable'
import { Button } from '@/components/ui/Button'
import { Pagination } from '@/components/ui/Pagination'
import { ROUTES } from '@/constants/routes'
import { config } from '@/constants/config'
import { useAdminProducts, useProductMutations } from '@/hooks/queries/useProducts'
import { useToast } from '@/hooks/useToast'
import type { Product } from '@/types/product'
import { formatCurrency } from '@/utils/currency'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function AdminProductsPage() {
  const [page, setPage] = useState(1)
  const { data, isLoading } = useAdminProducts({ page, page_size: config.pageSize })
  const { remove } = useProductMutations()
  const toast = useToast()

  const columns: Column<Product>[] = [
    { key: 'name', header: 'Name', render: (r) => r.name },
    { key: 'slug', header: 'Slug', render: (r) => r.slug },
    { key: 'price', header: 'Price', render: (r) => formatCurrency(r.price) },
    {
      key: 'active',
      header: 'Status',
      render: (r) => (
        <span className={r.is_active ? 'text-emerald-600' : 'text-ink-500'}>
          {r.is_active ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex gap-2">
          <Link to={ROUTES.admin.productEdit(r.id)} className="text-sm text-brand-700">
            Edit
          </Link>
          <button
            type="button"
            className="text-sm text-red-600"
            onClick={async () => {
              if (!confirm('Delete product?')) return
              try {
                await remove.mutateAsync(r.id)
                toast.success('Product deleted')
              } catch (e) {
                toast.error(e instanceof Error ? e.message : 'Delete failed')
              }
            }}
          >
            Delete
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Products</h1>
        <Link to={ROUTES.admin.productNew}>
          <Button>Add Product</Button>
        </Link>
      </div>
      {isLoading ? (
        <p className="text-sm text-ink-500">Loading...</p>
      ) : (
        <>
          <DataTable columns={columns} data={data?.items ?? []} keyExtractor={(r) => r.id} />
          {data && <Pagination page={data.page} pages={data.pages} onPageChange={setPage} />}
        </>
      )}
    </div>
  )
}
