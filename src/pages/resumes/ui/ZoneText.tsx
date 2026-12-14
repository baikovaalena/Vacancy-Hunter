import type { ReactNode } from 'react'
import styles from './ZoneText.module.scss'

interface IProps {
  title: ReactNode
  hint: ReactNode
}

export const ZoneText = ({ title, hint }: IProps) => {
  return (
    <span className={styles.text}>
      <span className={styles.title}>{title}</span>
      <span className={styles.hint}>{hint}</span>
    </span>
  )
}
