import { queryOptions } from '@tanstack/react-query'
import { apiRequest } from '@/shared/api'
import type { IUser, IUserUpdateInput } from '../model/types'

export const getMe = () => {
  return apiRequest<IUser>('/me')
}

export const updateMe = (input: IUserUpdateInput) => {
  return apiRequest<IUser>('/me', { method: 'PATCH', body: input })
}

export const meQuery = queryOptions({
  queryKey: ['me'],
  queryFn: getMe,
})
