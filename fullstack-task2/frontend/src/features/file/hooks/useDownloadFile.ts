import { useMutation } from '@tanstack/react-query'
import { downloadFile } from '../api'

export const useDownloadFile = () => {
  return useMutation<{ url: string }, unknown, string>({
    mutationFn: (id) => downloadFile(id),
    onSuccess: (data) => {
      const link = document.createElement('a')
      link.href = data.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },
  })
}
