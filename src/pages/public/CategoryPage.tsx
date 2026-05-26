import { PageHero } from '@/components/layout/PageHero'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { config } from '@/constants/config'
import { ProductCard } from '@/features/products/ProductCard'
import { useCategoryTree } from '@/hooks/queries/useCategories'
import { useProducts } from '@/hooks/queries/useProducts'
import { useAppDispatch } from '@/hooks/useAppDispatch'
import { useToast } from '@/hooks/useToast'
import { findCategoryBreadcrumb } from '@/utils/category-tree'
import { addItem } from '@/store/cartSlice'
import type { Product } from '@/types/product'
import { useParams, useSearchParams } from 'react-router-dom'

export function CategoryPage() {
  const { slug = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page') ?? 1)
  const { data: tree } = useCategoryTree()
  const { data, isLoading } = useProducts({
    page,
    page_size: config.pageSize,
    category_slug: slug,
  })
  const dispatch = useAppDispatch()
  const toast = useToast()
  const breadcrumb = tree ? findCategoryBreadcrumb(tree, slug) : []
  const categoryName = breadcrumb.at(-1)?.name ?? slug

  const handleAdd = (product: Product) => {
    const size = product.sizes[0]?.size_label
    if (!size) return toast.error('Select a size on the product page')
    dispatch(addItem({ product, size }))
    toast.success('Added to cart')
  }

  const categoryPath = breadcrumb.map((c) => c.name).join(' › ')

  return (
    <div className="space-y-6">
      <PageHero
        small
        overline={categoryPath || 'Category'}
        title={categoryName}
        description="Curated pieces for this collection."
      />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : data?.items.length === 0 ? (
        <EmptyState title="No products in this category" />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data?.items.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={handleAdd} />
            ))}
          </div>
          {data && (
            <Pagination
              page={data.page}
              pages={data.pages}
              onPageChange={(p) => setSearchParams({ page: String(p) })}
            />
          )}
        </>
      )}
    </div>
  )
}
