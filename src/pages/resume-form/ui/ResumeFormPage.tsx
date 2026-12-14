import { Link, useParams } from 'react-router'
import { ROUTES } from '@/shared/config'
import { ChevronLeftIcon } from '@/shared/ui/icons'
import { EditResumeForm } from './EditResumeForm'
import { ResumeForm } from './ResumeForm'
import styles from './ResumeFormPage.module.scss'

export const ResumeFormPage = () => {
  const { id } = useParams()

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to={ROUTES.resumes} className={styles.back} aria-label="Мои резюме">
          <ChevronLeftIcon size={22} className="mobile-only" />
          <span className="desktop-only">← Мои резюме</span>
        </Link>
        <h1 className={styles.title}>{id ? 'Редактирование резюме' : 'Новое резюме'}</h1>
      </header>

      <div className={styles.content}>{id ? <EditResumeForm id={id} /> : <ResumeForm />}</div>
    </div>
  )
}
