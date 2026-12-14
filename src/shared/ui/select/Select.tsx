import clsx from 'clsx'
import type { ComponentProps } from 'react'
import { ChevronDownIcon } from '@/shared/ui/icons'
import styles from './Select.module.scss'
import type { ISelectOption } from './types'

interface IProps extends ComponentProps<'select'> {
  label: string
  options: ISelectOption[]
  placeholder?: string
  error?: string
}

export const Select = ({ label, options, placeholder, error, className, ...rest }: IProps) => {
  return (
    <label className={clsx(styles.label, className)}>
      {label}
      <span className={styles.control}>
        <select className={styles.select} aria-invalid={Boolean(error)} {...rest}>
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className={styles.arrow} />
      </span>
      {error && <span className={styles.error}>{error}</span>}
    </label>
  )
}
