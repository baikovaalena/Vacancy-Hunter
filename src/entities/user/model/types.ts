export type TEducationLevel =
  'SECONDARY' | 'VOCATIONAL' | 'INCOMPLETE_HIGHER' | 'BACHELOR' | 'SPECIALIST' | 'MASTER' | 'PHD'

export interface IEducation {
  id: string
  level: TEducationLevel
  institution: string
  specialization: string | null
  graduationYear: number
}

export interface IUser {
  id: string
  username: string | null
  firstName: string
  lastName: string | null
  photoUrl: string | null
  location: string | null
  educations: IEducation[]
  createdAt: string
}

export interface IEducationInput {
  level: TEducationLevel
  institution: string
  specialization: string | null
  graduationYear: number
}

export interface IUserUpdateInput {
  location: string | null
  educations: IEducationInput[]
}
