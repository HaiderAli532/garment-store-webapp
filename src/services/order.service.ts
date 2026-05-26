import { apiClient } from '@/api/axios.client'
import { ENDPOINTS } from '@/api/endpoints'
import { config } from '@/constants/config'
import { mockApi } from '@/lib/mock-data'
import type { PaginatedResponse } from '@/types/api'
import type { CreateOrderPayload, Order, OrderStatus } from '@/types/order'

export const orderService = {
  async create(payload: CreateOrderPayload): Promise<Order> {
    if (config.useMockApi) return mockApi.createOrder(payload)
    const { data } = await apiClient.post<Order>(ENDPOINTS.orders.create, payload)
    return data
  },

  async adminList(params: {
    page?: number
    page_size?: number
    status?: OrderStatus
  }): Promise<PaginatedResponse<Order>> {
    if (config.useMockApi) return mockApi.adminGetOrders(params)
    const { data } = await apiClient.get<PaginatedResponse<Order>>(ENDPOINTS.orders.admin, { params })
    return data
  },

  async adminGetById(id: string): Promise<Order> {
    if (config.useMockApi) return mockApi.adminGetOrder(id)
    const { data } = await apiClient.get<Order>(ENDPOINTS.orders.adminById(id))
    return data
  },

  async adminUpdateStatus(id: string, status: OrderStatus): Promise<Order> {
    if (config.useMockApi) return mockApi.adminUpdateOrderStatus(id, status)
    const { data } = await apiClient.patch<Order>(ENDPOINTS.orders.adminStatus(id), { status })
    return data
  },
}
