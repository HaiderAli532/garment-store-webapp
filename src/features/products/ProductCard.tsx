import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'
import { formatCurrency } from '@/utils/currency'
import type { Product } from '@/types/product'
import { memo } from 'react'
import { Link } from 'react-router-dom'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}

export const ProductCard = memo(function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const image =
    product.primary_image_url ??
    product.images.find((i) => i.is_primary)?.url ??
    product.images[0]?.url

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={ROUTES.productDetail(product.slug)} className="relative block aspect-[4/5] overflow-hidden bg-muted">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-500">No image</div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={ROUTES.productDetail(product.slug)}>
          <h3 className="font-semibold text-ink-900 line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-lg font-bold text-brand-700">{formatCurrency(product.price)}</p>
        {product.rating != null && (
          <p className="text-xs text-ink-500">★ {product.rating.toFixed(1)}</p>
        )}
        <div className="mt-auto flex gap-2 pt-2">
          {onAddToCart && product.sizes[0] && (
            <Button size="sm" className="flex-1" onClick={() => onAddToCart(product)}>
              Add to Cart
            </Button>
          )}
          <Link to={ROUTES.productDetail(product.slug)} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
})
