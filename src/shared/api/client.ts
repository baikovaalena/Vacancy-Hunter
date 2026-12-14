import { API_URL, ROUTES } from '@/shared/config'
import { ApiError } from './errors'
import { type IAuthTokens, tokenStorage } from './tokens'

export type TRequestOptions = Omit<RequestInit, 'body'> & { body?: unknown }

// Общий промис: если несколько запросов разом получили 401, refresh будет один
let refreshing: Promise<boolean> | null = null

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

const refresh = async (): Promise<boolean> => {
  const refreshToken = tokenStorage.getRefreshToken()
  if (!refreshToken) {
    return false
  }

  const response = await send('/auth/refresh', { method: 'POST', body: { refreshToken } })

  if (response.status >= 500) {
    throw new ApiError(response.status, await response.json().catch(() => undefined))
  }

  if (!response.ok) {
    return false
  }

  const tokens: IAuthTokens = await response.json()
  tokenStorage.set(tokens)
  return true
}

const refreshOnce = (): Promise<boolean> => {
  if (refreshing === null) {
    refreshing = refresh().finally(() => {
      refreshing = null
    })
  }

  return refreshing
}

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
