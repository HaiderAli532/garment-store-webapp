export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true',
  cartStorageKey: 'garment_store_cart_v1',
  authStorageKey: 'garment_store_auth_v1',
  defaultCurrency: 'USD',
  defaultShipping: 6,
  pageSize: 12,
  staleTime: 60_000,
} as const
