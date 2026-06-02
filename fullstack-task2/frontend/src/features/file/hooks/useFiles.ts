import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { fetchFiles } from '../api'
import type { FileRecord } from '../../../types'

export const useFiles = (): UseQueryResult<FileRecord[], unknown> => {
  return useQuery<FileRecord[], unknown, FileRecord[]>({
    queryKey: ['files'],
    queryFn: fetchFiles,
    staleTime: 1000 * 60,
  })
}
