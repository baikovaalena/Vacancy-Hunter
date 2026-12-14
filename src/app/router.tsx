import { createBrowserRouter, Navigate, redirect } from 'react-router'
import { MAX_RESUMES, resumesQuery } from '@/entities/resume'
import { LoginPage } from '@/pages/login'
import { ProfilePage } from '@/pages/profile'
import { ResumeFormPage } from '@/pages/resume-form'
import { ResumesPage } from '@/pages/resumes'
import { tokenStorage } from '@/shared/api'
import { ROUTES } from '@/shared/config'
import { AppLayout } from '@/widgets/app-layout'
import { queryClient } from './providers/queryClient'

const requireAuth = () => {
  if (!tokenStorage.hasSession()) {
    throw redirect(ROUTES.login)
  }
  return null
}

const redirectIfAuthorized = () => {
  if (tokenStorage.hasSession()) {
    throw redirect(ROUTES.resumes)
  }
  return null
}

const requireFreeResumeSlot = async () => {
  const resumes = await queryClient.ensureQueryData(resumesQuery).catch(() => [])
  if (resumes.length >= MAX_RESUMES) {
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
    element: <AppLayout />,
    children: [
      { path: ROUTES.vacancies, element: <p>Вакансии — экран в разработке</p> },
      { path: ROUTES.vacancy, element: <p>Вакансия — экран в разработке</p> },
      { path: ROUTES.resumes, element: <ResumesPage /> },
      {
        path: ROUTES.resumeNew,
        loader: requireFreeResumeSlot,
        element: <ResumeFormPage />,
      },
      { path: ROUTES.resumeEdit, element: <ResumeFormPage /> },
      { path: ROUTES.profile, element: <ProfilePage /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.login} replace />,
  },
])
