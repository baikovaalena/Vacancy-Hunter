import type { IUser, IUserUpdateInput, TEducationLevel } from '@/entities/user'
import type { IProfileFormValues } from './types'

export const toFormValues = (user: IUser): IProfileFormValues => {
  return {
    location: user.location ?? '',
    educations: user.educations.map((education) => ({
      level: education.level,
      institution: education.institution,
      specialization: education.specialization ?? '',
      graduationYear: String(education.graduationYear),
    })),
  }
}

export const toUserUpdateInput = (values: IProfileFormValues): IUserUpdateInput => {
  return {
    location: values.location.trim() || null,
    educations: values.educations.map((education) => ({
      level: education.level as TEducationLevel,
      institution: education.institution.trim(),
      specialization: education.specialization.trim() || null,
      graduationYear: Number(education.graduationYear),
    })),
  }
}
