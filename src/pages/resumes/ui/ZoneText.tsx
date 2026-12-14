import type { ReactNode } from 'react'
import styles from './ZoneText.module.scss'

interface IZoneTextProps {
  title: ReactNode
  hint: ReactNode
}

export function ZoneText({ title, hint }: IZoneTextProps) {
  return (
    <span className={styles.text}>
      <span className={styles.title}>{title}</span>
      <span className={styles.hint}>{hint}</span>
    </span>
  )
}
