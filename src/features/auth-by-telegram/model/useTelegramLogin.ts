import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { ApiError, tokenStorage } from '@/shared/api'
import { ROUTES, TELEGRAM_BOT_ID } from '@/shared/config'
import { preloadTelegramWidget, requestTelegramAuth } from '@/shared/lib/telegram'
import { loginByTelegram } from '../api/loginByTelegram'

const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError && error.status === 401) {
    return 'Telegram не подтвердил вход. Попробуйте ещё раз.'
  }
  return 'Не удалось войти. Попробуйте ещё раз.'
}

export const useTelegramLogin = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [isAuthorizing, setIsAuthorizing] = useState(false)
  const [widgetError, setWidgetError] = useState<string | null>(null)

  // Грузим скрипт Telegram заранее: если загружать по клику, браузер может заблокировать окно входа
  useEffect(() => {
    preloadTelegramWidget().catch(() => undefined)
  }, [])

  const mutation = useMutation({
    mutationFn: loginByTelegram,
    onSuccess: (tokens) => {
      tokenStorage.set(tokens)
      queryClient.clear()
      navigate(ROUTES.resumes, { replace: true })
    },
  })

  // Окно Telegram открывается в самом обработчике клика, а не внутри mutationFn:
  // мутация запускается асинхронно, и браузер мог бы заблокировать всплывающее окно.
  const login = () => {
    if (!TELEGRAM_BOT_ID) {
      setWidgetError('Не задан VITE_TELEGRAM_BOT_ID')
      return
    }

    setWidgetError(null)
    mutation.reset()
    setIsAuthorizing(true)

    requestTelegramAuth(TELEGRAM_BOT_ID)
      .then((data) => {
        // null — пользователь закрыл окно Telegram
        if (data) {
          mutation.mutate(data)
        }
      })
      .catch((error: unknown) => {
        setWidgetError(error instanceof Error ? error.message : 'Не удалось открыть Telegram')
      })
      .finally(() => setIsAuthorizing(false))
  }

  return {
    login,
    isPending: isAuthorizing || mutation.isPending,
    error: widgetError ?? (mutation.error ? getErrorMessage(mutation.error) : null),
  }
}
