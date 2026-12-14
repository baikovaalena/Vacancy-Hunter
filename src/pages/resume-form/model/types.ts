export interface IExperienceFormValues {
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

export interface IResumeFormValues {
  title: string
  about: string
  skills: string
  experiences: IExperienceFormValues[]
}
