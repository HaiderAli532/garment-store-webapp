import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import { orderService } from '@/services/order.service'
import type { CreateOrderPayload, OrderStatus } from '@/types/order'

export function useCreateOrder() {
  return useMutation({
    mutationFn: (payload: CreateOrderPayload) => orderService.create(payload),
  })
}

export function useAdminOrders(params: { page?: number; page_size?: number; status?: OrderStatus }) {
  return useQuery({
    queryKey: queryKeys.orders.adminList(params),
    queryFn: () => orderService.adminList(params),
    staleTime: 30_000,
  })
}

export function useAdminOrder(id: string) {
  return useQuery({
    queryKey: queryKeys.orders.adminDetail(id),
    queryFn: () => orderService.adminGetById(id),
    enabled: Boolean(id),
  })
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      orderService.adminUpdateStatus(id, status),
    onSuccess: (_, { id }) => {
      void qc.invalidateQueries({ queryKey: queryKeys.orders.all })
      void qc.invalidateQueries({ queryKey: queryKeys.orders.adminDetail(id) })
    },
  })
}
