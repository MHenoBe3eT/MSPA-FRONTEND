import type { LoginRequest, RegisterRequest, AuthResponse, RegisterResponse } from '@/types/auth'
import apiClient from './client'

export const login = (data: LoginRequest): Promise<AuthResponse> =>
  apiClient.post<AuthResponse>('/auth/login', data).then((r) => r.data)

export const register = (data: RegisterRequest): Promise<RegisterResponse> =>
  apiClient.post<RegisterResponse>('/auth/register', data).then((r) => r.data)
