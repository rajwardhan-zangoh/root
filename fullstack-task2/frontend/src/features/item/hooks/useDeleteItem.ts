import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteItem } from '../api'

export const useDeleteItem = () => {
  const queryClient = useQueryClient()
  return useMutation<{ success: boolean }, unknown, string>({
    mutationFn: (id) => deleteItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}
