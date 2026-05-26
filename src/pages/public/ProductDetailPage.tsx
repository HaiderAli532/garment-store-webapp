import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { ROUTES } from '@/constants/routes'
import { useProduct } from '@/hooks/queries/useProducts'
import { useAppDispatch } from '@/hooks/useAppDispatch'
import { useToast } from '@/hooks/useToast'
import { cn } from '@/lib/cn'
import { addItem } from '@/store/cartSlice'
import { formatCurrency } from '@/utils/currency'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, isError } = useProduct(slug)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState('')
  const dispatch = useAppDispatch()
  const toast = useToast()

  if (isLoading) {
    return (
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-square w-full" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-6 w-1/4" />
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return <p className="text-ink-500">Product not found.</p>
  }

  const images = product.images.length ? product.images : []
  const mainImage = selectedImage ?? product.primary_image_url ?? images[0]?.url
  const size = selectedSize || product.sizes[0]?.size_label || ''

  return (
    <div className="space-y-6">
      <PageHero small overline="Product" title={product.name} />

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          {mainImage && (
            <img src={mainImage} alt={product.name} className="detail-main-image" />
          )}
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {images.map((img) => (
              <button key={img.id} type="button" onClick={() => setSelectedImage(img.url)}>
                <img
                  src={img.url}
                  alt=""
                  className={cn('detail-thumb', mainImage === img.url && 'active')}
                />
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="font-display text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-bold text-brand-700">{formatCurrency(product.price)}</p>
          {product.rating != null && <p className="text-sm text-ink-500">★ {product.rating}</p>}
          <p className="text-ink-700">{product.description}</p>
          <div>
            <p className="mb-2 text-sm font-semibold">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSize(s.size_label)}
                  className={cn(
                    'rounded-xl border px-4 py-2 text-sm font-medium',
                    size === s.size_label
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-ink-100 hover:bg-muted',
                  )}
                >
                  {s.size_label}
                </button>
              ))}
            </div>
            <Link to={ROUTES.sizeGuide} className="mt-2 inline-block text-sm text-brand-700 underline">
              Size guide
            </Link>
          </div>
          <Button
            size="lg"
            onClick={() => {
              if (!size) return toast.error('Please select a size')
              dispatch(addItem({ product, size }))
              toast.success('Added to cart')
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}
