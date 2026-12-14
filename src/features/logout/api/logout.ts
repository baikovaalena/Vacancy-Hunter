import { apiRequest } from '@/shared/api'

export const logout = (refreshToken: string) => {
  return apiRequest<void>('/auth/logout', { method: 'POST', body: { refreshToken } })
}
