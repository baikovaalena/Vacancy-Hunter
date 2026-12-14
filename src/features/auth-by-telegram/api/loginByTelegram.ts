import { apiRequest, type IAuthTokens } from '@/shared/api'
import type { ITelegramAuthData } from '@/shared/lib/telegram'

/** POST /auth/telegram — 401, если данные Telegram невалидны или устарели */
export const loginByTelegram = (data: ITelegramAuthData): Promise<IAuthTokens> => {
  return apiRequest<IAuthTokens>('/auth/telegram', {
    method: 'POST',
    body: data,
  })
}
