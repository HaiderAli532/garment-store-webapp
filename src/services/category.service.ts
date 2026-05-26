import { apiClient } from '@/api/axios.client'
import { ENDPOINTS } from '@/api/endpoints'
import { config } from '@/constants/config'
import { mockApi } from '@/lib/mock-data'
import type { Category, CategoryPayload } from '@/types/category'

export const categoryService = {
  async list(): Promise<Category[]> {
    if (config.useMockApi) return mockApi.getCategories()
    const { data } = await apiClient.get<Category[]>(ENDPOINTS.categories.list)
    return data
  },

  async tree(): Promise<Category[]> {
    if (config.useMockApi) return mockApi.getCategoryTree()
    const { data } = await apiClient.get<Category[]>(ENDPOINTS.categories.tree)
    return data
  },

  async adminList(): Promise<Category[]> {
    if (config.useMockApi) return mockApi.adminGetCategories()
    const { data } = await apiClient.get<Category[]>(ENDPOINTS.categories.admin)
    return data
  },

  async create(payload: CategoryPayload): Promise<Category> {
    if (config.useMockApi) return mockApi.adminUpsertCategory(payload)
    const { data } = await apiClient.post<Category>(ENDPOINTS.categories.admin, payload)
    return data
  },

  async update(id: string, payload: CategoryPayload): Promise<Category> {
    if (config.useMockApi) return mockApi.adminUpsertCategory(payload, id)
    const { data } = await apiClient.patch<Category>(ENDPOINTS.categories.adminById(id), payload)
    return data
  },

  async remove(id: string): Promise<void> {
    if (config.useMockApi) return mockApi.adminDeleteCategory(id)
    await apiClient.delete(ENDPOINTS.categories.adminById(id))
  },
}
