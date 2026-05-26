import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { config } from '@/constants/config'
import { queryKeys } from '@/lib/query-keys'
import { productService } from '@/services/product.service'
import type { ProductFilters, ProductPayload } from '@/types/product'

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: queryKeys.products.list(filters),
    queryFn: () => productService.list(filters),
    staleTime: config.staleTime,
    placeholderData: (prev) => prev,
  })
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: queryKeys.products.detail(slug),
    queryFn: () => productService.getBySlug(slug),
    enabled: Boolean(slug),
    staleTime: config.staleTime,
  })
}

export function useAdminProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: queryKeys.products.adminList(filters),
    queryFn: () => productService.adminList(filters),
    staleTime: config.staleTime,
  })
}

export function useProductMutations() {
  const qc = useQueryClient()
  const invalidate = () => void qc.invalidateQueries({ queryKey: queryKeys.products.all })
  const create = useMutation({
    mutationFn: (payload: ProductPayload) => productService.create(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ProductPayload }) =>
      productService.update(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => productService.remove(id),
    onSuccess: invalidate,
  })
  return { create, update, remove }
}
