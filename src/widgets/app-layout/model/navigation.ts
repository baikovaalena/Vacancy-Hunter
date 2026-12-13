import { ROUTES } from '@/shared/config'

export interface INavItem {
  to: string
  label: string
}

export const NAV_ITEMS: INavItem[] = [
  { to: ROUTES.vacancies, label: 'Вакансии' },
  { to: ROUTES.resumes, label: 'Резюме' },
  { to: ROUTES.profile, label: 'Профиль' },
]
