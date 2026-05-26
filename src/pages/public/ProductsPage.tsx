import { PageHero } from '@/components/layout/PageHero'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { config } from '@/constants/config'
import { CategoryTree } from '@/features/categories/CategoryTree'
import { ProductCard } from '@/features/products/ProductCard'
import { useCategoryTree } from '@/hooks/queries/useCategories'
import { useProducts } from '@/hooks/queries/useProducts'
import { useDebounce } from '@/hooks/useDebounce'
import { useAppDispatch } from '@/hooks/useAppDispatch'
import { useToast } from '@/hooks/useToast'
import { addItem } from '@/store/cartSlice'
import type { Product } from '@/types/product'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('q') ?? '')
  const debouncedSearch = useDebounce(search)
  const page = Number(searchParams.get('page') ?? 1)
  const sort = (searchParams.get('sort') as 'featured' | 'price_asc' | 'price_desc') ?? 'featured'

  const { data: tree } = useCategoryTree()
  const { data, isLoading, isError, error } = useProducts({
    page,
    page_size: config.pageSize,
    search: debouncedSearch || undefined,
    sort,
  })

  const dispatch = useAppDispatch()
  const toast = useToast()

  const handleAdd = (product: Product) => {
    const size = product.sizes[0]?.size_label
    if (!size) return toast.error('Select a size on the product page')
    dispatch(addItem({ product, size }))
    toast.success('Added to cart')
  }

  return (
    <div className="space-y-6">
      <PageHero
        small
        overline="Collection"
        title="Kidswear Essentials"
        description="Browse our full catalog with filters and search."
      />

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="surface-card hidden lg:block">
          <h2 className="mb-3 text-sm font-semibold text-ink-700">Categories</h2>
          {tree && <CategoryTree nodes={tree} />}
        </aside>

        <div className="space-y-4">
          <div className="surface-card flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setSearchParams((p) => {
                  const next = new URLSearchParams(p)
                  if (e.target.value) next.set('q', e.target.value)
                  else next.delete('q')
                  next.set('page', '1')
                  return next
                })
              }}
              className="flex-1"
            />
            <Select
              label=""
              value={sort}
              onChange={(e) =>
                setSearchParams((p) => {
                  const next = new URLSearchParams(p)
                  next.set('sort', e.target.value)
                  return next
                })
              }
              options={[
                { value: 'featured', label: 'Featured' },
                { value: 'price_asc', label: 'Price: Low to High' },
                { value: 'price_desc', label: 'Price: High to Low' },
              ]}
              className="sm:w-48"
            />
          </div>

          {isLoading && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          )}
          {isError && (
            <EmptyState title="Could not load products" description={error?.message} />
          )}
          {!isLoading && data?.items.length === 0 && (
            <EmptyState title="No products found" description="Try a different search or category." />
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data?.items.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={handleAdd} />
            ))}
          </div>
          {data && (
            <Pagination
              page={data.page}
              pages={data.pages}
              onPageChange={(p) =>
                setSearchParams((prev) => {
                  const next = new URLSearchParams(prev)
                  next.set('page', String(p))
                  return next
                })
              }
            />
          )}
        </div>
      </div>
    </div>
  )
}
