import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Button } from '@/shared/ui/button'
import styles from './FormCard.module.scss'

interface IProps {
  children: ReactNode
  removeLabel?: ReactNode
  onRemove: () => void
  className?: string
}

export const FormCard = ({ children, removeLabel = 'Удалить', onRemove, className }: IProps) => {
  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.grid}>{children}</div>
      <Button variant="dangerText" size="sm" className={styles.remove} onClick={onRemove}>
        {removeLabel}
      </Button>
    </div>
  )
}
