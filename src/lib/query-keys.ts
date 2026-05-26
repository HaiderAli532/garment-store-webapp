export const queryKeys = {
  categories: {
    all: ['categories'] as const,
    tree: () => [...queryKeys.categories.all, 'tree'] as const,
    detail: (slug: string) => [...queryKeys.categories.all, 'detail', slug] as const,
  },
  products: {
    all: ['products'] as const,
    list: (filters: object) => [...queryKeys.products.all, 'list', filters] as const,
    detail: (slug: string) => [...queryKeys.products.all, 'detail', slug] as const,
    adminList: (filters: object) => [...queryKeys.products.all, 'admin', filters] as const,
  },
  orders: {
    all: ['orders'] as const,
    adminList: (filters: object) => [...queryKeys.orders.all, 'admin', filters] as const,
    adminDetail: (id: string) => [...queryKeys.orders.all, 'admin', id] as const,
  },
  auth: {
    me: ['auth', 'me'] as const,
  },
} as const
