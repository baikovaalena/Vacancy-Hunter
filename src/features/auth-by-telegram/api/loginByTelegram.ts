import { apiRequest, type IAuthTokens } from '@/shared/api'
import type { ITelegramAuthData } from '@/shared/lib/telegram'

export const loginByTelegram = (data: ITelegramAuthData) => {
  return apiRequest<IAuthTokens>('/auth/telegram', { method: 'POST', body: data })
}
