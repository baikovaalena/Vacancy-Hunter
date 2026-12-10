import { createBrowserRouter, Navigate, redirect } from 'react-router'
import { LoginPage } from '@/pages/login'
import { tokenStorage } from '@/shared/api'
import { ROUTES } from '@/shared/config'

function requireAuth() {
  if (!tokenStorage.hasSession()) {
    throw redirect(ROUTES.login)
  }
  return null
}

function redirectIfAuthorized() {
  if (tokenStorage.hasSession()) {
    throw redirect(ROUTES.resumes)
  }
  return null
}

export const router = createBrowserRouter([
  {
    path: ROUTES.login,
    loader: redirectIfAuthorized,
    element: <LoginPage />,
  },
  {
    loader: requireAuth,
    children: [{ path: ROUTES.resumes, element: <p>Резюме — экран в разработке</p> }],
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.login} replace />,
  },
])
