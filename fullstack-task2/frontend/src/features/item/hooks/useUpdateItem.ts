import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateItem } from '../api'
import type { Item } from '../../../types'

export const useUpdateItem = () => {
  const queryClient = useQueryClient()
  return useMutation<Item, unknown, { id: string; payload: { name: string; description?: string; category: string } }>({
    mutationFn: ({ id, payload }) => updateItem(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}
