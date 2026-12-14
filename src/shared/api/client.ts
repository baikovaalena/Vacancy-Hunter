import { API_URL, ROUTES } from '@/shared/config'
import { ApiError } from './errors'
import { type IAuthTokens, tokenStorage } from './tokens'

/** Как RequestInit, но body — любой объект (уйдёт JSON) или FormData */
export type TRequestOptions = Omit<RequestInit, 'body'> & { body?: unknown }

// Общий промис: если несколько запросов разом получили 401, refresh будет один
let refreshing: Promise<boolean> | null = null

/**
 * false — сессия недействительна, нужно выходить на /login.
 * Временные сбои (нет сети, 5xx) бросают ошибку: токены остаются, запрос просто падает.
 */
const refresh = async (): Promise<boolean> => {
  const refreshToken = tokenStorage.getRefreshToken()
  if (!refreshToken) {
    return false
  }

  // Ошибку сети не ловим — она уходит наверх как есть
  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  })

  if (response.status >= 500) {
    throw new ApiError(response.status, await response.json().catch(() => undefined))
  }

  if (!response.ok) {
    return false
  }

  // Без токенов в ответе сессию не продлить — считаем её недействительной
  const data = (await response.json().catch(() => null)) as Partial<IAuthTokens> | null
  if (typeof data?.accessToken !== 'string' || typeof data.refreshToken !== 'string') {
    return false
  }

  tokenStorage.set({ accessToken: data.accessToken, refreshToken: data.refreshToken })
  return true
}

/**
 * Запускает refresh, только если он ещё не идёт.
 * Если уже идёт — возвращает тот же промис, и все ждут один результат.
 */
const refreshOnce = (): Promise<boolean> => {
  if (refreshing === null) {
    refreshing = refresh().finally(() => {
      // refresh закончился (успешно или нет) — следующий 401 запустит новый
      refreshing = null
    })
  }

  return refreshing
}

const send = (path: string, { body, ...init }: TRequestOptions) => {
  const headers = new Headers(init.headers)
  const token = tokenStorage.getAccessToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const isJson = body !== undefined && !(body instanceof FormData)
  if (isJson) {
    headers.set('Content-Type', 'application/json')
  }

  return fetch(`${API_URL}${path}`, {
    ...init,
    headers,
    body: isJson ? JSON.stringify(body) : (body as FormData | undefined),
  })
}

/**
 * Запрос к API. Если запрос с токеном получил 401 — один раз обновляем токены
 * (POST /auth/refresh) и повторяем. Refresh-токен отклонён — выходим на /login;
 * нет сети или 5xx на refresh — ошибка пробрасывается, сессия сохраняется.
 */
export const apiRequest = async <T = unknown>(
  path: string,
  options: TRequestOptions = {},
): Promise<T> => {
  const hadToken = tokenStorage.getAccessToken() !== null
  let response = await send(path, options)

  if (response.status === 401 && hadToken) {
    const refreshed = await refreshOnce()

    if (refreshed) {
      response = await send(path, options)
    } else {
      tokenStorage.clear()
      window.location.assign(ROUTES.login)
    }
  }

  const data: unknown = await response.json().catch(() => undefined)
  if (!response.ok) {
    throw new ApiError(response.status, data)
  }
  return data as T
}
