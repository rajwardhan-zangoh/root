import apiClient from '../../../services/apiClient'
import type { Item, PaginatedItems } from '../../../types'

interface FetchItemsParams {
  page: number
  limit: number
  search?: string
  category?: string
}

export const fetchItems = async ({ page, limit, search, category }: FetchItemsParams) => {
  const params = {
    page,
    limit,
    ...(search ? { search } : {}),
    ...(category ? { category } : {}),
  }
  const response = await apiClient.get<PaginatedItems>('/items', { params })
  return response.data
}

export const createItem = async (payload: { name: string; description?: string; category: string }) => {
  const response = await apiClient.post<Item>('/items', payload)
  return response.data
}

export const updateItem = async (id: string, payload: { name: string; description?: string; category: string }) => {
  const response = await apiClient.put<Item>(`/items/${id}`, payload)
  return response.data
}

export const deleteItem = async (id: string) => {
  const response = await apiClient.delete<{ success: boolean }>(`/items/${id}`)
  return response.data
}
