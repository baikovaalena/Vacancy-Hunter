import { BriefcaseIcon } from '@/shared/ui/icons'
import styles from './Logo.module.scss'
import type { ILogoProps } from './types'

export function Logo({ size = 'md' }: ILogoProps) {
  return (
    <div className={`${styles.logo} ${styles[size]}`}>
      <div className={styles.mark}>
        <BriefcaseIcon />
      </div>
      <span className={styles.name}>[НАЗВАНИЕ]</span>
    </div>
  )
}
