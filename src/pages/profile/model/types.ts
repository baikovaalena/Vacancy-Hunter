import type { TEducationLevel } from '@/entities/user'

export interface IEducationFormValues {
  level: TEducationLevel | ''
  institution: string
  specialization: string
  graduationYear: string
}

export interface IProfileFormValues {
  location: string
  educations: IEducationFormValues[]
}
