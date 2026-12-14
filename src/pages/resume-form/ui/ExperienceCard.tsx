import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MONTH_YEAR_PATTERN } from '@/shared/lib/date'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Textarea } from '@/shared/ui/textarea'
import type { IExperienceFormValues, IResumeFormValues } from '../model/types'
import styles from './ExperienceCard.module.scss'

interface IProps {
  index: number
  register: UseFormRegister<IResumeFormValues>
  errors?: FieldErrors<IExperienceFormValues>
  onRemove: () => void
}

const datePattern = { value: MONTH_YEAR_PATTERN, message: 'Формат ММ.ГГГГ' }

export const ExperienceCard = ({ index, register, errors, onRemove }: IProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.grid}>
        <Input
          label="Компания"
          className={styles.wide}
          error={errors?.company?.message}
          {...register(`experiences.${index}.company`, { required: 'Укажите компанию' })}
        />
        <Input
          label="Должность"
          className={styles.wide}
          error={errors?.position?.message}
          {...register(`experiences.${index}.position`, { required: 'Укажите должность' })}
        />
        <Input
          label="Начало"
          placeholder="ММ.ГГГГ"
          maxLength={7}
          error={errors?.startDate?.message}
          {...register(`experiences.${index}.startDate`, {
            required: 'Укажите дату',
            pattern: datePattern,
          })}
        />
        <Input
          label="Окончание"
          placeholder="сейчас"
          maxLength={7}
          error={errors?.endDate?.message}
          {...register(`experiences.${index}.endDate`, { pattern: datePattern })}
        />
      </div>

      <Textarea label="Чем занимались" rows={2} {...register(`experiences.${index}.description`)} />

      <Button variant="dangerText" size="sm" className={styles.remove} onClick={onRemove}>
        <span className="desktop-only">Удалить место работы</span>
        <span className="mobile-only">Удалить</span>
      </Button>
    </div>
  )
}
