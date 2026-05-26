export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    me: '/auth/me',
  },
  categories: {
    list: '/categories',
    tree: '/categories/tree',
    bySlug: (slug: string) => `/categories/${slug}`,
    admin: '/admin/categories',
    adminById: (id: string) => `/admin/categories/${id}`,
  },
  products: {
    list: '/products',
    bySlug: (slug: string) => `/products/${slug}`,
    admin: '/admin/products',
    adminById: (id: string) => `/admin/products/${id}`,
  },
  orders: {
    create: '/orders',
    admin: '/admin/orders',
    adminById: (id: string) => `/admin/orders/${id}`,
    adminStatus: (id: string) => `/admin/orders/${id}/status`,
  },
} as const
