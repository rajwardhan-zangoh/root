import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createItem } from '../api'
import type { Item } from '../../../types'

export const useCreateItem = () => {
  const queryClient = useQueryClient()
  return useMutation<Item, unknown, { name: string; description?: string; category: string }>({
    mutationFn: (payload) => createItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}
