export type TWorkFormat = 'REMOTE' | 'HYBRID' | 'OFFICE'

export interface IExperience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string | null
  description: string
}

export interface IResume {
  id: string
  title: string
  skills: string[]
  workFormats: TWorkFormat[]
  about: string
  experiences: IExperience[]
  createdAt: string
  updatedAt: string
}

export interface IResumeListItem {
  id: string
  title: string
  skills: string[]
  workFormats: TWorkFormat[]
  updatedAt: string
}

export interface IResumeInput {
  title: string
  skills: string[]
  workFormats: TWorkFormat[]
  about: string
  experiences: Omit<IExperience, 'id'>[]
}
