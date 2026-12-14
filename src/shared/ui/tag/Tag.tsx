import type { PropsWithChildren } from 'react'
import styles from './Tag.module.scss'

export function Tag({ children }: PropsWithChildren) {
  return <span className={styles.tag}>{children}</span>
}
