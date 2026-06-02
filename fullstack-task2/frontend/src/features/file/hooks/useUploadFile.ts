import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadFile } from '../api'
import type { UploadResponse } from '../../../types'

export const useUploadFile = (onUploadProgress: (progress: number) => void) => {
  const queryClient = useQueryClient()
  return useMutation<UploadResponse, unknown, FormData>({
    mutationFn: (formData) => uploadFile(formData, onUploadProgress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] })
    },
  })
}
