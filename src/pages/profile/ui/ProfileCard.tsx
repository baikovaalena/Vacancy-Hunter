import { useState } from 'react'
import type { IUser } from '@/entities/user'
import { Button } from '@/shared/ui/button'
import styles from './ProfileCard.module.scss'

interface IProps {
  user: IUser
  isLoggingOut: boolean
  onLogout: () => void
}

export const ProfileCard = ({ user, isLoggingOut, onLogout }: IProps) => {
  const [isPhotoBroken, setIsPhotoBroken] = useState(false)

  const fullName = user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName
  const initials = `${user.firstName[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()

  return (
    <section className={styles.card}>
      {user.photoUrl && !isPhotoBroken ? (
        <img
          className={styles.avatar}
          src={user.photoUrl}
          alt=""
          onError={() => setIsPhotoBroken(true)}
        />
      ) : (
        <div className={styles.avatar} aria-hidden="true">
          {initials}
        </div>
      )}

      <div className={styles.info}>
        <span className={styles.name}>{fullName}</span>
        <span className={styles.meta}>
          {user.username && `@${user.username} · `}
          <span className="desktop-only">вход через Telegram</span>
          <span className="mobile-only">Telegram</span>
        </span>
      </div>

      <Button
        variant="dangerOutline"
        className="desktop-only"
        disabled={isLoggingOut}
        onClick={onLogout}
      >
        Выйти
      </Button>
    </section>
  )
}
