import { SectionHeader } from '@/components/common/SectionHeader'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { ROUTES } from '@/constants/routes'
import { HomeHero } from '@/features/home/HomeHero'
import { PromoBanner } from '@/features/home/PromoBanner'
import { TestimonialsSection } from '@/features/home/TestimonialsSection'
import { ProductCard } from '@/features/products/ProductCard'
import { useCategoryTree } from '@/hooks/queries/useCategories'
import { useProducts } from '@/hooks/queries/useProducts'
import { useAppDispatch } from '@/hooks/useAppDispatch'
import { addItem } from '@/store/cartSlice'
import { useToast } from '@/hooks/useToast'
import type { Product } from '@/types/product'
import { Link } from 'react-router-dom'

export function HomePage() {
  const { data: tree, isLoading: treeLoading } = useCategoryTree()
  const { data: productsData, isLoading: productsLoading } = useProducts({
    page: 1,
    page_size: 4,
    sort: 'featured',
  })
  const dispatch = useAppDispatch()
  const toast = useToast()

  const handleAdd = (product: Product) => {
    const size = product.sizes[0]?.size_label
    if (!size) {
      toast.error('No sizes available')
      return
    }
    dispatch(addItem({ product, size }))
    toast.success('Added to cart')
  }

  const rootCategories = tree?.filter((c) => !c.parent_id) ?? tree ?? []

  return (
    <div className="home-page">
      <HomeHero />

      <section>
        <SectionHeader
          title="Shop by Category"
          description="Browse collections tailored for every age and occasion."
        />
        {treeLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(rootCategories.length ? rootCategories : tree ?? []).slice(0, 4).map((cat) => (
              <Link key={cat.id} to={ROUTES.category(cat.slug)} className="category-tile group">
                {cat.image_url ? (
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    loading="lazy"
                    className="category-tile-image"
                  />
                ) : (
                  <div className="category-tile-image flex items-center justify-center bg-muted text-ink-500">
                    {cat.name}
                  </div>
                )}
                <div className="category-tile-body">
                  <h3 className="category-tile-title">{cat.name}</h3>
                  <p className="category-tile-cta group-hover:underline">Explore →</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeader
          title="Featured Products"
          description="Hand-picked favourites from our latest drop."
          action={
            <Link
              to={ROUTES.products}
              className="shrink-0 text-sm font-semibold text-brand-700 hover:underline"
            >
              View all
            </Link>
          }
        />
        {productsLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {productsData?.items.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={handleAdd} />
            ))}
          </div>
        )}
      </section>

      <PromoBanner />

      <TestimonialsSection />
    </div>
  )
}
