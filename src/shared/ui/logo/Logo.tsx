import { BriefcaseIcon } from '@/shared/ui/icons'
import styles from './Logo.module.scss'

export function Logo() {
  return (
    <div className={styles.logo}>
      <div className={styles.mark}>
        <BriefcaseIcon />
      </div>
      {/* TODO: название продукта */}
      <span className={styles.name}>[НАЗВАНИЕ]</span>
    </div>
  )
}
