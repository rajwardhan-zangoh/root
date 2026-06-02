import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import apiClient from '../../../services/apiClient'

export interface UserStats {
  total_items: number
  total_files: number
  storage_used: string
}

export const useUserStats = (): UseQueryResult<UserStats, unknown> => {
  return useQuery<UserStats, unknown, UserStats>({
    queryKey: ['userStats'],
    queryFn: async () => {
      const response = await apiClient.get<UserStats>('/users/me/stats')
      return response.data
    },
    staleTime: 1000 * 60,
  })
}
