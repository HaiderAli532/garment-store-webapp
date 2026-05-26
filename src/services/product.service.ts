import { apiClient, createCancellableRequest } from '@/api/axios.client'
import { ENDPOINTS } from '@/api/endpoints'
import { config } from '@/constants/config'
import { mockApi } from '@/lib/mock-data'
import type { PaginatedResponse } from '@/types/api'
import type { Product, ProductFilters, ProductPayload } from '@/types/product'

export const productService = {
  async list(filters: ProductFilters = {}, requestKey = 'products-list'): Promise<PaginatedResponse<Product>> {
    if (config.useMockApi) return mockApi.getProducts(filters)
    const signal = createCancellableRequest(requestKey)
    const { data } = await apiClient.get<PaginatedResponse<Product>>(ENDPOINTS.products.list, {
      params: filters,
      signal,
    })
    return data
  },

  async getBySlug(slug: string): Promise<Product> {
    if (config.useMockApi) return mockApi.getProductBySlug(slug)
    const { data } = await apiClient.get<Product>(ENDPOINTS.products.bySlug(slug))
    return data
  },

  async adminList(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    if (config.useMockApi) return mockApi.adminGetProducts(filters)
    const { data } = await apiClient.get<PaginatedResponse<Product>>(ENDPOINTS.products.admin, {
      params: filters,
    })
    return data
  },

  async create(payload: ProductPayload): Promise<Product> {
    if (config.useMockApi) return mockApi.adminUpsertProduct(payload)
    const { data } = await apiClient.post<Product>(ENDPOINTS.products.admin, payload)
    return data
  },

  async update(id: string, payload: ProductPayload): Promise<Product> {
    if (config.useMockApi) return mockApi.adminUpsertProduct(payload, id)
    const { data } = await apiClient.patch<Product>(ENDPOINTS.products.adminById(id), payload)
    return data
  },

  async remove(id: string): Promise<void> {
    if (config.useMockApi) return mockApi.adminDeleteProduct(id)
    await apiClient.delete(ENDPOINTS.products.adminById(id))
  },
}
