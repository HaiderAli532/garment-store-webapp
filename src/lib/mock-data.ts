import type { AdminUser, AuthTokens } from '@/types/auth'
import type { Category } from '@/types/category'
import type { Order, OrderStatus } from '@/types/order'
import type { Product } from '@/types/product'
import type { PaginatedResponse } from '@/types/api'

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

let categories: Category[] = [
  {
    id: 'c-kids',
    parent_id: null,
    name: 'Kids',
    slug: 'kids',
    image_url:
      'https://images.pexels.com/photos/3661550/pexels-photo-3661550.jpeg?auto=compress&cs=tinysrgb&w=900',
    description: 'Kids collection',
    sort_order: 0,
    is_active: true,
  },
  {
    id: 'c-boys',
    parent_id: 'c-kids',
    name: 'Boys',
    slug: 'boys',
    image_url:
      'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=900',
    description: null,
    sort_order: 0,
    is_active: true,
  },
  {
    id: 'c-girls',
    parent_id: 'c-kids',
    name: 'Girls',
    slug: 'girls',
    image_url:
      'https://images.pexels.com/photos/1620770/pexels-photo-1620770.jpeg?auto=compress&cs=tinysrgb&w=900',
    description: null,
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'c-baby',
    parent_id: 'c-kids',
    name: 'Baby',
    slug: 'baby',
    image_url:
      'https://images.pexels.com/photos/459953/pexels-photo-459953.jpeg?auto=compress&cs=tinysrgb&w=900',
    description: null,
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'c-shirts',
    parent_id: 'c-boys',
    name: 'Shirts',
    slug: 'boys-shirts',
    image_url: null,
    description: null,
    sort_order: 0,
    is_active: true,
  },
]

let products: Product[] = [
  {
    id: 'p1',
    category_id: 'c-shirts',
    category_slug: 'boys-shirts',
    category_name: 'Shirts',
    name: 'Denim Explorer Set',
    slug: 'denim-explorer-set',
    description: 'Premium two-piece look with breathable cotton lining.',
    price: 49,
    rating: 5,
    is_active: true,
    primary_image_url:
      'https://images.pexels.com/photos/5559987/pexels-photo-5559987.jpeg?auto=compress&cs=tinysrgb&w=900',
    images: [
      {
        id: 'i1',
        url: 'https://images.pexels.com/photos/5559987/pexels-photo-5559987.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt_text: null,
        sort_order: 0,
        is_primary: true,
      },
      {
        id: 'i2',
        url: 'https://images.pexels.com/photos/1620768/pexels-photo-1620768.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt_text: null,
        sort_order: 1,
        is_primary: false,
      },
    ],
    sizes: [
      { id: 's1', size_label: 'S', sort_order: 0 },
      { id: 's2', size_label: 'M', sort_order: 1 },
      { id: 's3', size_label: 'L', sort_order: 2 },
    ],
  },
  {
    id: 'p2',
    category_id: 'c-girls',
    category_slug: 'girls',
    category_name: 'Girls',
    name: 'Floral Day Dress',
    slug: 'floral-day-dress',
    description: 'Soft floral day dress for playful moments.',
    price: 39,
    rating: 4,
    is_active: true,
    primary_image_url:
      'https://images.pexels.com/photos/5623078/pexels-photo-5623078.jpeg?auto=compress&cs=tinysrgb&w=900',
    images: [
      {
        id: 'i3',
        url: 'https://images.pexels.com/photos/5623078/pexels-photo-5623078.jpeg?auto=compress&cs=tinysrgb&w=900',
        alt_text: null,
        sort_order: 0,
        is_primary: true,
      },
    ],
    sizes: [
      { id: 's4', size_label: 'S', sort_order: 0 },
      { id: 's5', size_label: 'M', sort_order: 1 },
    ],
  },
  {
    id: 'p3',
    category_id: 'c-baby',
    category_slug: 'baby',
    category_name: 'Baby',
    name: 'Cloud Knit Romper',
    slug: 'cloud-knit-romper',
    description: 'Warm stretchable romper with delicate knit.',
    price: 29,
    rating: 5,
    is_active: true,
    primary_image_url:
      'https://images.pexels.com/photos/3661367/pexels-photo-3661367.jpeg?auto=compress&cs=tinysrgb&w=900',
    images: [
      {
        id: 'i4',
        url: 'https://images.pexels.com/photos/3661367/pexels-photo-3661367.jpeg?auto=compress&cs=tinysrgb&w=900',
        alt_text: null,
        sort_order: 0,
        is_primary: true,
      },
    ],
    sizes: [{ id: 's6', size_label: '0-3M', sort_order: 0 }],
  },
]

let orders: Order[] = []

const adminUser: AdminUser = {
  id: 'admin-1',
  email: 'admin@garmentstore.com',
  full_name: 'Store Admin',
  is_active: true,
}

export const mockApi = {
  async login(email: string, password: string): Promise<AuthTokens> {
    await delay()
    if (email === 'admin@garmentstore.com' && password === 'admin123') {
      return { access_token: 'mock-jwt-token', token_type: 'bearer' }
    }
    throw new Error('Invalid email or password')
  },
  async me(): Promise<AdminUser> {
    await delay(200)
    return adminUser
  },
  async getCategories(): Promise<Category[]> {
    await delay()
    return categories.filter((c) => c.is_active)
  },
  async getCategoryTree(): Promise<Category[]> {
    await delay()
    const { buildCategoryTree } = await import('@/utils/category-tree')
    return buildCategoryTree(categories.filter((c) => c.is_active))
  },
  async getProducts(params: {
    page?: number
    page_size?: number
    category_slug?: string
    search?: string
    sort?: string
    is_active?: boolean
  }): Promise<PaginatedResponse<Product>> {
    await delay()
    let list = [...products]
    if (params.is_active !== undefined) list = list.filter((p) => p.is_active === params.is_active)
    else list = list.filter((p) => p.is_active)
    if (params.category_slug) {
      const cat = categories.find((c) => c.slug === params.category_slug)
      const ids = cat ? [cat.id, ...categories.filter((c) => c.parent_id === cat.id).map((c) => c.id)] : []
      list = list.filter((p) => ids.includes(p.category_id) || p.category_slug === params.category_slug)
    }
    if (params.search) {
      const q = params.search.toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(q))
    }
    if (params.sort === 'price_asc') list.sort((a, b) => a.price - b.price)
    if (params.sort === 'price_desc') list.sort((a, b) => b.price - a.price)
    const page = params.page ?? 1
    const page_size = params.page_size ?? 12
    const start = (page - 1) * page_size
    const items = list.slice(start, start + page_size)
    return {
      items,
      total: list.length,
      page,
      page_size,
      pages: Math.ceil(list.length / page_size) || 1,
    }
  },
  async getProductBySlug(slug: string): Promise<Product> {
    await delay()
    const p = products.find((x) => x.slug === slug)
    if (!p) throw new Error('Product not found')
    return p
  },
  async createOrder(payload: import('@/types/order').CreateOrderPayload): Promise<Order> {
    await delay(600)
    const subtotal = payload.items.reduce((sum, item) => {
      const p = products.find((x) => x.id === item.product_id)
      return sum + (p?.price ?? 0) * item.quantity
    }, 0)
    const shipping = 6
    const order: Order = {
      id: crypto.randomUUID(),
      order_number: `GS-${Date.now().toString().slice(-8)}`,
      status: 'pending',
      customer_name: payload.customer_name,
      customer_email: payload.customer_email,
      customer_phone: payload.customer_phone ?? null,
      shipping_line1: payload.shipping_line1,
      shipping_line2: payload.shipping_line2 ?? null,
      shipping_city: payload.shipping_city,
      shipping_state: payload.shipping_state ?? null,
      shipping_postal_code: payload.shipping_postal_code,
      shipping_country: payload.shipping_country ?? 'US',
      subtotal,
      shipping_amount: shipping,
      total: subtotal + shipping,
      currency: 'USD',
      notes: payload.notes ?? null,
      created_at: new Date().toISOString(),
      items: payload.items.map((item) => {
        const p = products.find((x) => x.id === item.product_id)!
        return {
          id: crypto.randomUUID(),
          product_id: item.product_id,
          product_name: p.name,
          unit_price: p.price,
          size: item.size,
          quantity: item.quantity,
          line_total: p.price * item.quantity,
          product_image_url: p.primary_image_url ?? p.images[0]?.url ?? null,
        }
      }),
    }
    orders.unshift(order)
    return order
  },
  async adminGetCategories(): Promise<Category[]> {
    await delay()
    return categories
  },
  async adminUpsertCategory(data: import('@/types/category').CategoryPayload, id?: string) {
    await delay()
    if (id) {
      categories = categories.map((c) => (c.id === id ? { ...c, ...data, id } : c))
      return categories.find((c) => c.id === id)!
    }
    const created: Category = {
      id: crypto.randomUUID(),
      parent_id: data.parent_id ?? null,
      name: data.name,
      slug: data.slug,
      image_url: data.image_url ?? null,
      description: data.description ?? null,
      sort_order: data.sort_order ?? 0,
      is_active: data.is_active ?? true,
    }
    categories.push(created)
    return created
  },
  async adminDeleteCategory(id: string) {
    await delay()
    categories = categories.filter((c) => c.id !== id && c.parent_id !== id)
  },
  async adminGetProducts(params: { page?: number; page_size?: number; search?: string }) {
    return mockApi.getProducts({ ...params, is_active: undefined })
  },
  async adminUpsertProduct(data: import('@/types/product').ProductPayload, id?: string) {
    await delay()
    const cat = categories.find((c) => c.id === data.category_id)
    if (id) {
      products = products.map((p) =>
        p.id === id
          ? {
              ...p,
              ...data,
              images: data.images?.map((img, i) => ({
                id: `img-${i}`,
                url: img.url,
                alt_text: img.alt_text ?? null,
                sort_order: img.sort_order ?? i,
                is_primary: img.is_primary ?? i === 0,
              })) ?? p.images,
              sizes: data.sizes?.map((s, i) => ({
                id: `sz-${i}`,
                size_label: s.size_label,
                sort_order: s.sort_order ?? i,
              })) ?? p.sizes,
              primary_image_url: data.images?.[0]?.url ?? p.primary_image_url,
              category_slug: cat?.slug,
              category_name: cat?.name,
            }
          : p,
      )
      return products.find((p) => p.id === id)!
    }
    const created: Product = {
      id: crypto.randomUUID(),
      category_id: data.category_id,
      category_slug: cat?.slug,
      category_name: cat?.name,
      name: data.name,
      slug: data.slug,
      description: data.description,
      price: data.price,
      rating: data.rating ?? null,
      is_active: data.is_active ?? true,
      primary_image_url: data.images?.[0]?.url,
      images:
        data.images?.map((img, i) => ({
          id: crypto.randomUUID(),
          url: img.url,
          alt_text: img.alt_text ?? null,
          sort_order: img.sort_order ?? i,
          is_primary: img.is_primary ?? i === 0,
        })) ?? [],
      sizes:
        data.sizes?.map((s, i) => ({
          id: crypto.randomUUID(),
          size_label: s.size_label,
          sort_order: s.sort_order ?? i,
        })) ?? [],
    }
    products.push(created)
    return created
  },
  async adminDeleteProduct(id: string) {
    await delay()
    products = products.filter((p) => p.id !== id)
  },
  async adminGetOrders(params: { page?: number; page_size?: number; status?: OrderStatus }) {
    await delay()
    let list = [...orders]
    if (params.status) list = list.filter((o) => o.status === params.status)
    const page = params.page ?? 1
    const page_size = params.page_size ?? 10
    const start = (page - 1) * page_size
    return {
      items: list.slice(start, start + page_size),
      total: list.length,
      page,
      page_size,
      pages: Math.ceil(list.length / page_size) || 1,
    }
  },
  async adminGetOrder(id: string) {
    await delay()
    const o = orders.find((x) => x.id === id)
    if (!o) throw new Error('Order not found')
    return o
  },
  async adminUpdateOrderStatus(id: string, status: OrderStatus) {
    await delay()
    orders = orders.map((o) => (o.id === id ? { ...o, status } : o))
    return orders.find((o) => o.id === id)!
  },
}
