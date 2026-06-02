import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../../stores'
import { fetchCurrentUser, loginUser, registerUser } from '../api'
import type { AuthResponse, User } from '../../../types'

const hydrateUser = async (): Promise<User | null> => {
  try {
    return await fetchCurrentUser()
  } catch {
    return null
  }
}

export const useLogin = () => {
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  return useMutation<AuthResponse, unknown, { email: string; password: string }>({
    mutationFn: (payload) => loginUser(payload),
    onSuccess: async (data) => {
      const user = await hydrateUser()
      login(data.access_token, user ?? { id: '', email: '' })
      navigate('/dashboard')
    },
  })
}

export const useRegister = () => {
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  return useMutation<AuthResponse, unknown, { full_name: string; email: string; password: string }>({
    mutationFn: (payload) => registerUser(payload),
    onSuccess: async (data) => {
      const user = await hydrateUser()
      login(data.access_token, user ?? { id: '', email: '' })
      navigate('/dashboard')
    },
  })
}
