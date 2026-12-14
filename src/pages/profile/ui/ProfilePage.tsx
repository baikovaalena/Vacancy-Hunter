import { useQuery } from '@tanstack/react-query'
import clsx from 'clsx'
import { meQuery } from '@/entities/user'
import { useLogout } from '@/features/logout'
import { Button } from '@/shared/ui/button'
import { Status } from '@/shared/ui/status'
import { ProfileCard } from './ProfileCard'
import { ProfileForm } from './ProfileForm'
import styles from './ProfilePage.module.scss'

export const ProfilePage = () => {
  const { data: user, isPending, isError, refetch } = useQuery(meQuery)
  const { logout, isPending: isLoggingOut } = useLogout()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Профиль</h1>

      {isPending && <Status text="Загружаем профиль…" />}

      {isError && <Status text="Не удалось загрузить профиль." onRetry={refetch} />}

      {user && (
        <>
          <ProfileCard user={user} isLoggingOut={isLoggingOut} onLogout={logout} />
          <ProfileForm user={user} />
        </>
      )}

      <Button
        variant="dangerText"
        className={clsx(styles.logout, 'mobile-only')}
        disabled={isLoggingOut}
        onClick={logout}
      >
        Выйти
      </Button>
    </div>
  )
}
