import clsx from 'clsx'
import type { ComponentProps } from 'react'
import styles from './Input.module.scss'

interface IProps extends ComponentProps<'input'> {
  label: string
  error?: string
}

export const Input = ({ label, error, className, ...rest }: IProps) => {
  return (
    <label className={clsx(styles.label, className)}>
      {label}
      <input className={styles.input} aria-invalid={Boolean(error)} {...rest} />
      {error && <span className={styles.error}>{error}</span>}
    </label>
  )
}
