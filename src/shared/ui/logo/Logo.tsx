import { BriefcaseIcon } from '@/shared/ui/icons'
import styles from './Logo.module.scss'
import type { TLogoSize } from './types'

interface IProps {
  size?: TLogoSize
}

export const Logo = ({ size = 'md' }: IProps) => {
  return (
    <div className={`${styles.logo} ${styles[size]}`}>
      <div className={styles.mark}>
        <BriefcaseIcon />
      </div>
      <span className={styles.name}>[НАЗВАНИЕ]</span>
    </div>
  )
}
