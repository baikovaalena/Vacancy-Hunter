import { useMutation, useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { useFieldArray, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import {
  createResume,
  resumesQuery,
  updateResume,
  type IResume,
  type IResumeInput,
} from '@/entities/resume'
import { ROUTES } from '@/shared/config'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Textarea } from '@/shared/ui/textarea'
import { EMPTY_EXPERIENCE } from '../model/constants'
import { toFormValues, toResumeInput } from '../model/formValues'
import type { IResumeFormValues } from '../model/types'
import { ExperienceCard } from './ExperienceCard'
import styles from './ResumeForm.module.scss'

interface IProps {
  resume?: IResume
}

export const ResumeForm = ({ resume }: IProps) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IResumeFormValues>({ defaultValues: toFormValues(resume) })

  const { fields, append, remove } = useFieldArray({ control, name: 'experiences' })

  const saving = useMutation({
    mutationFn: (input: IResumeInput) => {
      return resume ? updateResume(resume.id, input) : createResume(input)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: resumesQuery.queryKey })
      navigate(ROUTES.resumes)
    },
  })

  const submit = (values: IResumeFormValues) => {
    saving.mutate(toResumeInput(values, resume))
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(submit)} noValidate>
      <section className={styles.section}>
        <h2 className={clsx(styles.sectionTitle, 'desktop-only')}>Основное</h2>
        <Input
          label="Название резюме"
          error={errors.title?.message}
          {...register('title', { required: 'Укажите название резюме' })}
        />
        <Textarea label="О себе" rows={3} {...register('about')} />
        <Input label="Навыки" placeholder="Через запятую" {...register('skills')} />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Опыт работы</h2>
          <span className={clsx(styles.count, 'desktop-only')}>Мест работы: {fields.length}</span>
          <span className={clsx(styles.count, 'mobile-only')}>Мест: {fields.length}</span>
        </div>

        {fields.map((field, index) => (
          <ExperienceCard
            key={field.id}
            index={index}
            register={register}
            errors={errors.experiences?.[index]}
            onRemove={() => remove(index)}
          />
        ))}

        <button type="button" className={styles.add} onClick={() => append(EMPTY_EXPERIENCE)}>
          <span className="desktop-only">+ Добавить место работы</span>
          <span className="mobile-only">+ Место работы</span>
        </button>
      </section>

      {saving.isError && (
        <p className={styles.error} role="alert">
          Не удалось сохранить резюме. Попробуйте ещё раз.
        </p>
      )}

      <div className={styles.footer}>
        <Button
          variant="secondary"
          size="lg"
          className="desktop-only"
          onClick={() => navigate(ROUTES.resumes)}
        >
          Отмена
        </Button>
        <Button type="submit" size="lg" className={styles.save} disabled={saving.isPending}>
          {saving.isPending ? 'Сохраняем…' : 'Сохранить'}
        </Button>
      </div>
    </form>
  )
}
