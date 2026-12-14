import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Button } from '@/shared/ui/button'
import styles from './Status.module.scss'

interface IProps {
  text: string
  onRetry?: () => void
  children?: ReactNode
  className?: string
}

export const Status = ({ text, onRetry, children, className }: IProps) => {
  return (
    <div className={clsx(styles.root, className)}>
      <p className={styles.text}>{text}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={() => onRetry()}>
          Повторить
        </Button>
      )}
      {children}
    </div>
  )
}
