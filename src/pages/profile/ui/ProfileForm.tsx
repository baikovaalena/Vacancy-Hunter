import { useMutation, useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { useFieldArray, useForm } from 'react-hook-form'
import { meQuery, updateMe, type IUser } from '@/entities/user'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { EMPTY_EDUCATION } from '../model/constants'
import { toFormValues, toUserUpdateInput } from '../model/formValues'
import type { IProfileFormValues } from '../model/types'
import { EducationCard } from './EducationCard'
import styles from './ProfileForm.module.scss'

interface IProps {
  user: IUser
}

export const ProfileForm = ({ user }: IProps) => {
  const queryClient = useQueryClient()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IProfileFormValues>({ defaultValues: toFormValues(user) })

  const { fields, append, remove } = useFieldArray({ control, name: 'educations' })

  const saving = useMutation({
    mutationFn: updateMe,
    onSuccess: (updatedUser) => queryClient.setQueryData(meQuery.queryKey, updatedUser),
  })

  const submit = (values: IProfileFormValues) => {
    saving.mutate(toUserUpdateInput(values))
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(submit)} noValidate>
      <section className={styles.section}>
        <h2 className={clsx(styles.sectionTitle, 'desktop-only')}>Личные данные</h2>
        <div className={styles.grid}>
          <Input label="Город" {...register('location')} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Образование</h2>

        {fields.map((field, index) => (
          <EducationCard
            key={field.id}
            index={index}
            register={register}
            errors={errors.educations?.[index]}
            onRemove={() => remove(index)}
          />
        ))}

        <button type="button" className={styles.add} onClick={() => append(EMPTY_EDUCATION)}>
          <span className="desktop-only">+ Добавить образование</span>
          <span className="mobile-only">+ Образование</span>
        </button>
      </section>

      {saving.isError && (
        <p className={styles.error} role="alert">
          Не удалось сохранить профиль. Попробуйте ещё раз.
        </p>
      )}

      <div className={styles.footer}>
        {saving.isSuccess && <p className={styles.success}>Изменения сохранены</p>}
        <Button type="submit" size="lg" className={styles.save} disabled={saving.isPending}>
          {saving.isPending ? 'Сохраняем…' : 'Сохранить'}
        </Button>
      </div>
    </form>
  )
}
