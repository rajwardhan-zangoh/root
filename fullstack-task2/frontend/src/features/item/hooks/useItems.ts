import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { fetchItems } from '../api'
import type { PaginatedItems } from '../../../types'

interface UseItemsOptions {
  page: number
  search: string
  category: string
}

export const useItems = ({ page, search, category }: UseItemsOptions): UseQueryResult<PaginatedItems, unknown> => {
  return useQuery<PaginatedItems, unknown, PaginatedItems>({
     queryKey: ['items', page, search, category],
     queryFn: () => fetchItems({ page, limit: 20, search, category }),
     placeholderData: (previousData) => previousData,
   })
}
