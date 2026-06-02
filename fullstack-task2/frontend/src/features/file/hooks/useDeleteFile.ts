import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteFile } from '../api'

export const useDeleteFile = () => {
  const queryClient = useQueryClient()
  return useMutation<{ success: boolean }, unknown, string>({
    mutationFn: (id) => deleteFile(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] })
    },
  })
}
