import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { tokenStorage } from '@/shared/api'
import { ROUTES } from '@/shared/config'
import { logout } from '../api/logout'

export const useLogout = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async () => {
      const refreshToken = tokenStorage.getRefreshToken()
      if (refreshToken) {
        await logout(refreshToken)
      }
    },
    onSettled: () => {
      tokenStorage.clear()
      queryClient.clear()
      navigate(ROUTES.login, { replace: true })
    },
  })

  return {
    logout: () => mutation.mutate(),
    isPending: mutation.isPending,
  }
}
