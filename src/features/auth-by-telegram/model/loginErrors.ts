import { ApiError } from '@/shared/api'

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError && error.status === 401) {
    return 'Telegram не подтвердил вход. Попробуйте ещё раз.'
  }
  return 'Не удалось войти. Попробуйте ещё раз.'
}
