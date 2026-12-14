import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { resumeQuery } from '@/entities/resume'
import { ApiError } from '@/shared/api'
import { ROUTES } from '@/shared/config'
import { Button } from '@/shared/ui/button'
import { ResumeForm } from './ResumeForm'
import styles from './ResumeFormPage.module.scss'

interface IProps {
  id: string
}

export const EditResumeForm = ({ id }: IProps) => {
  const { data: resume, isPending, isError, error, refetch } = useQuery(resumeQuery(id))

  if (isPending) {
    return <p className={styles.status}>Загружаем резюме…</p>
  }

  if (isError && error instanceof ApiError && error.status === 404) {
    return (
      <div className={styles.status}>
        <p>Резюме не найдено.</p>
        <Link to={ROUTES.resumes}>Вернуться к списку резюме</Link>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={styles.status}>
        <p>Не удалось загрузить резюме.</p>
        <Button variant="secondary" size="sm" onClick={() => refetch()}>
          Повторить
        </Button>
      </div>
    )
  }

  return <ResumeForm resume={resume} />
}
