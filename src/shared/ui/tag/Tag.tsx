import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Tag.module.scss'

interface IProps {
  children: ReactNode
  className?: string
}

export const Tag = ({ children, className }: IProps) => {
  return <span className={clsx(styles.tag, className)}>{children}</span>
}
