import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { config } from '@/constants/config'
import { queryKeys } from '@/lib/query-keys'
import { categoryService } from '@/services/category.service'
import type { CategoryPayload } from '@/types/category'

export function useCategoryTree() {
  return useQuery({
    queryKey: queryKeys.categories.tree(),
    queryFn: () => categoryService.tree(),
    staleTime: config.staleTime,
  })
}

export function useAdminCategories() {
  return useQuery({
    queryKey: [...queryKeys.categories.all, 'admin'],
    queryFn: () => categoryService.adminList(),
    staleTime: config.staleTime,
  })
}

export function useCategoryMutations() {
  const qc = useQueryClient()
  const invalidate = () => {
    void qc.invalidateQueries({ queryKey: queryKeys.categories.all })
  }
  const create = useMutation({
    mutationFn: (payload: CategoryPayload) => categoryService.create(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CategoryPayload }) =>
      categoryService.update(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => categoryService.remove(id),
    onSuccess: invalidate,
  })
  return { create, update, remove }
}
