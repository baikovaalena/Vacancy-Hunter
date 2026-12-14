import type { IResume, IResumeInput } from '@/entities/resume'
import { isoToMonthYear, monthYearToIso } from '@/shared/lib/date'
import type { IResumeFormValues } from './types'

export const toFormValues = (resume?: IResume): IResumeFormValues => {
  if (!resume) {
    return { title: '', about: '', skills: '', experiences: [] }
  }

  return {
    title: resume.title,
    about: resume.about,
    skills: resume.skills.join(', '),
    experiences: resume.experiences.map((experience) => ({
      company: experience.company,
      position: experience.position,
      startDate: isoToMonthYear(experience.startDate),
      endDate: experience.endDate ? isoToMonthYear(experience.endDate) : '',
      description: experience.description,
    })),
  }
}

export const toResumeInput = (values: IResumeFormValues, resume?: IResume): IResumeInput => {
  return {
    title: values.title.trim(),
    about: values.about.trim(),
    skills: values.skills
      .split(',')
      .map((skill) => skill.trim())
      .filter((skill) => skill !== ''),
    workFormats: resume?.workFormats ?? [],
    experiences: values.experiences.map((experience) => ({
      company: experience.company.trim(),
      position: experience.position.trim(),
      startDate: monthYearToIso(experience.startDate),
      endDate: experience.endDate ? monthYearToIso(experience.endDate) : null,
      description: experience.description.trim(),
    })),
  }
}
