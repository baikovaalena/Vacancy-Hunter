import { EDUCATION_LEVEL_LABELS } from '@/entities/user'
import type { ISelectOption } from '@/shared/ui/select'
import type { IEducationFormValues } from './types'

export const EMPTY_EDUCATION: IEducationFormValues = {
  level: '',
  institution: '',
  specialization: '',
  graduationYear: '',
}

export const EDUCATION_LEVEL_OPTIONS: ISelectOption[] = Object.entries(EDUCATION_LEVEL_LABELS).map(
  ([value, label]) => ({ value, label }),
)

export const YEAR_PATTERN = /^\d{4}$/
