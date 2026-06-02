import apiClient from '../../../services/apiClient'
import type { AuthResponse, User } from '../../../types'

export const loginUser = async (payload: { email: string; password: string }) => {
  const response = await apiClient.post<AuthResponse>('/users/login', payload)
  return response.data
}

export const registerUser = async (payload: { full_name: string; email: string; password: string }) => {
  const response = await apiClient.post<AuthResponse>('/users/register', payload)
  return response.data
}

export const fetchCurrentUser = async () => {
  const response = await apiClient.get<User>('/users/me')
  return response.data
}
