import clsx from 'clsx'
import type { ComponentProps } from 'react'
import styles from './Textarea.module.scss'

interface IProps extends ComponentProps<'textarea'> {
  label: string
  error?: string
}

export const Textarea = ({ label, error, className, rows = 3, ...rest }: IProps) => {
  return (
    <label className={clsx(styles.label, className)}>
      {label}
      <textarea className={styles.textarea} rows={rows} aria-invalid={Boolean(error)} {...rest} />
      {error && <span className={styles.error}>{error}</span>}
    </label>
  )
}
