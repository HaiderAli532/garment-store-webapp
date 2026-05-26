export interface ProductImage {
  id: string
  url: string
  alt_text: string | null
  sort_order: number
  is_primary: boolean
}

export interface ProductSize {
  id: string
  size_label: string
  sort_order: number
}

export interface Product {
  id: string
  category_id: string
  category_slug?: string
  category_name?: string
  name: string
  slug: string
  description: string
  price: number
  rating: number | null
  is_active: boolean
  images: ProductImage[]
  sizes: ProductSize[]
  primary_image_url?: string
}

export interface ProductPayload {
  category_id: string
  name: string
  slug: string
  description: string
  price: number
  rating?: number | null
  is_active?: boolean
  images?: { url: string; alt_text?: string; sort_order?: number; is_primary?: boolean }[]
  sizes?: { size_label: string; sort_order?: number }[]
}

export interface ProductFilters {
  page?: number
  page_size?: number
  category_slug?: string
  search?: string
  sort?: 'featured' | 'price_asc' | 'price_desc' | 'newest'
  is_active?: boolean
}
