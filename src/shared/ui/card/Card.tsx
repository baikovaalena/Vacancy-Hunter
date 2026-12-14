import type { HTMLAttributes } from 'react'
import styles from './Card.module.scss'

export const Card = ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => {
  return <div className={className ? `${styles.card} ${className}` : styles.card} {...rest} />
}
