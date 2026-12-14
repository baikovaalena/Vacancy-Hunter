import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { MAX_RESUMES, resumesQuery } from '@/entities/resume'
import { ROUTES } from '@/shared/config'
import { Button } from '@/shared/ui/button'
import { PdfDropZone } from './PdfDropZone'
import { ResumeCard } from './ResumeCard'
import styles from './ResumesPage.module.scss'

export const ResumesPage = () => {
  const navigate = useNavigate()
  const { data: resumes, isPending, isError, refetch } = useQuery(resumesQuery)

  const isLimitReached = (resumes?.length ?? 0) >= MAX_RESUMES
  const openForm = () => navigate(ROUTES.resumeNew)

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Мои резюме</h1>
          <p className={styles.subtitle}>Под каждое резюме подбираются свои вакансии.</p>
        </div>
        <Button
          variant="secondary"
          className="desktop-only"
          disabled={isLimitReached}
          onClick={openForm}
        >
          Заполнить вручную
        </Button>
      </header>

      <PdfDropZone isLimitReached={isLimitReached} />

      <Button
        variant="secondary"
        fullWidth
        className="mobile-only"
        disabled={isLimitReached}
        onClick={openForm}
      >
        Заполнить вручную
      </Button>

      {isPending && <p className={styles.status}>Загружаем резюме…</p>}

      {isError && (
        <div className={styles.status}>
          <p>Не удалось загрузить резюме.</p>
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Повторить
          </Button>
        </div>
      )}

      {resumes && resumes.length > 0 && (
        <div className={styles.list}>
          {resumes.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      )}
    </div>
  )
}
