import clsx from 'clsx'
import { NavLink, Outlet, useLocation } from 'react-router'
import { Logo } from '@/shared/ui/logo'
import { NAV_ITEMS } from '../model/navigation'
import styles from './AppLayout.module.scss'

const linkClassName = (base: string, active: string) => {
  return ({ isActive }: { isActive: boolean }) => clsx(base, isActive && active)
}

export const AppLayout = () => {
  const { pathname } = useLocation()
  const isMenuScreen = NAV_ITEMS.some((item) => item.to === pathname)

  return (
    <div className={styles.layout}>
      <nav className={styles.sidebar} aria-label="Основное меню">
        <div className={styles.sidebarLogo}>
          <Logo size="sm" />
        </div>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={linkClassName(styles.sidebarLink, styles.sidebarLinkActive)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main className={styles.main}>
        <Outlet />
      </main>

      {isMenuScreen && (
        <nav className={styles.bottomNav} aria-label="Основное меню">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClassName(styles.bottomLink, styles.bottomLinkActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
