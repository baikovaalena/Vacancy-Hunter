import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Select } from '@/shared/ui/select'
import { EDUCATION_LEVEL_OPTIONS, YEAR_PATTERN } from '../model/constants'
import type { IEducationFormValues, IProfileFormValues } from '../model/types'
import styles from './EducationCard.module.scss'

interface IProps {
  index: number
  register: UseFormRegister<IProfileFormValues>
  errors?: FieldErrors<IEducationFormValues>
  onRemove: () => void
}

export const EducationCard = ({ index, register, errors, onRemove }: IProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.grid}>
        <Input
          label="Учебное заведение"
          className={styles.wide}
          error={errors?.institution?.message}
          {...register(`educations.${index}.institution`, {
            required: 'Укажите учебное заведение',
          })}
        />
        <Input
          label="Специальность"
          className={styles.wide}
          {...register(`educations.${index}.specialization`)}
        />
        <Select
          label="Степень"
          options={EDUCATION_LEVEL_OPTIONS}
          placeholder="Выберите"
          error={errors?.level?.message}
          {...register(`educations.${index}.level`, { required: 'Выберите степень' })}
        />
        <Input
          label="Год окончания"
          inputMode="numeric"
          maxLength={4}
          error={errors?.graduationYear?.message}
          {...register(`educations.${index}.graduationYear`, {
            required: 'Укажите год',
            pattern: { value: YEAR_PATTERN, message: 'Четыре цифры' },
          })}
        />
      </div>

      <Button variant="dangerText" size="sm" className={styles.remove} onClick={onRemove}>
        Удалить
      </Button>
    </div>
  )
}
