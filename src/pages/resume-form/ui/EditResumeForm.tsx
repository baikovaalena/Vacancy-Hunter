import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { resumeQuery } from '@/entities/resume'
import { ApiError } from '@/shared/api'
import { ROUTES } from '@/shared/config'
import { Status } from '@/shared/ui/status'
import { ResumeForm } from './ResumeForm'

interface IProps {
  id: string
}

export const EditResumeForm = ({ id }: IProps) => {
  const { data: resume, isPending, isError, error, refetch } = useQuery(resumeQuery(id))

  if (isPending) {
    return <Status text="Загружаем резюме…" />
  }

  if (error instanceof ApiError && error.status === 404) {
    return (
      <Status text="Резюме не найдено.">
        <Link to={ROUTES.resumes}>Вернуться к списку резюме</Link>
      </Status>
    )
  }

  if (isError) {
    return <Status text="Не удалось загрузить резюме." onRetry={refetch} />
  }

  return <ResumeForm resume={resume} />
}
