import { createBrowserRouter, Navigate } from 'react-router'
import { LoginPage } from '@/pages/login'

// Остальные роуты (resumes, profile, vacancies) и проверка авторизации
// добавляются по мере вёрстки экранов.
export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '*', element: <Navigate to="/login" replace /> },
])
