import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { generatePath, Link } from 'react-router'
import { deleteResume, resumesQuery, type IResumeListItem } from '@/entities/resume'
import { ROUTES } from '@/shared/config'
import { formatRelativeDate } from '@/shared/lib/date'
import { Button } from '@/shared/ui/button'
import { Card } from '@/shared/ui/card'
import { ErrorText } from '@/shared/ui/error-text'
import { Tag } from '@/shared/ui/tag'
import styles from './ResumeCard.module.scss'

export const ResumeCard = ({ resume }: { resume: IResumeListItem }) => {
  const queryClient = useQueryClient()
  const [isConfirming, setIsConfirming] = useState(false)

  const deletion = useMutation({
    mutationFn: () => deleteResume(resume.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: resumesQuery.queryKey }),
  })

  const cancel = () => {
    deletion.reset()
    setIsConfirming(false)
  }

  return (
    <Card className={styles.card}>
      <div className={styles.heading}>
        <h2 className={styles.title}>{resume.title}</h2>
        <p className={styles.meta}>Обновлено {formatRelativeDate(resume.updatedAt)}</p>
      </div>

      {resume.skills.length > 0 && (
        <ul className={styles.skills} aria-label="Навыки">
          {resume.skills.map((skill) => (
            <li key={skill}>
              <Tag>{skill}</Tag>
            </li>
          ))}
        </ul>
      )}

      {isConfirming ? (
        <div className={styles.actions}>
          <span className={styles.question}>
            <span className="desktop-only">Удалить резюме?</span>
            <span className="mobile-only">Удалить?</span>
          </span>
          <Button variant="secondary" size="sm" disabled={deletion.isPending} onClick={cancel}>
            Отмена
          </Button>
          <Button
            variant="danger"
            size="sm"
            disabled={deletion.isPending}
            onClick={() => deletion.mutate()}
          >
            Удалить
          </Button>
        </div>
      ) : (
        <div className={styles.actions}>
          <Link to={generatePath(ROUTES.resumeEdit, { id: resume.id })} className={styles.edit}>
            Редактировать
          </Link>
          <Button variant="dangerText" size="sm" onClick={() => setIsConfirming(true)}>
            Удалить
          </Button>
        </div>
      )}

      {deletion.isError && (
        <ErrorText className={styles.error}>
          Не удалось удалить резюме. Попробуйте ещё раз.
        </ErrorText>
      )}
    </Card>
  )
}
