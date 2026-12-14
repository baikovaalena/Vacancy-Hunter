import clsx from 'clsx'
import { BriefcaseIcon } from '@/shared/ui/icons'
import styles from './Logo.module.scss'
import type { TLogoSize } from './types'

interface IProps {
  size?: TLogoSize
  className?: string
}

export const Logo = ({ size = 'md', className }: IProps) => {
  return (
    <div className={clsx(styles.logo, styles[size], className)}>
      <div className={styles.mark}>
        <BriefcaseIcon />
      </div>
      <span className={styles.name}>[НАЗВАНИЕ]</span>
    </div>
  )
}
