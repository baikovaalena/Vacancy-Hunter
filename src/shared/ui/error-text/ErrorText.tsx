import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './ErrorText.module.scss'

interface IProps {
  children: ReactNode
  className?: string
}

export const ErrorText = ({ children, className }: IProps) => {
  return (
    <p className={clsx(styles.root, className)} role="alert">
      {children}
    </p>
  )
}
