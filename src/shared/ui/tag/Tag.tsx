import type { PropsWithChildren } from 'react'
import styles from './Tag.module.scss'

export const Tag = ({ children }: PropsWithChildren) => {
  return <span className={styles.tag}>{children}</span>
}
