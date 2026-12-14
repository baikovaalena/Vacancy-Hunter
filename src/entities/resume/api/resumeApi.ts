import { queryOptions } from '@tanstack/react-query'
import { apiRequest } from '@/shared/api'
import type { IResume, IResumeInput, IResumeListItem } from '../model/types'

export const getResumes = () => {
  return apiRequest<IResumeListItem[]>('/resumes')
}

export const createResume = (input: IResumeInput) => {
  return apiRequest<IResume>('/resumes', { method: 'POST', body: input })
}

export const deleteResume = (id: string) => {
  return apiRequest<void>(`/resumes/${id}`, { method: 'DELETE' })
}

export const parseResumePdf = (file: File) => {
  const body = new FormData()
  body.append('file', file)

  return apiRequest<IResumeInput>('/resumes/parse', { method: 'POST', body })
}

export const resumesQuery = queryOptions({
  queryKey: ['resumes'],
  queryFn: getResumes,
})
