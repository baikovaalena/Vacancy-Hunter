import { Button } from '@/shared/ui/button'
import { ErrorText } from '@/shared/ui/error-text'
import { TelegramIcon } from '@/shared/ui/icons'
import { useTelegramLogin } from '../model/useTelegramLogin'
import styles from './TelegramLoginButton.module.scss'

interface IProps {
  className?: string
}

export const TelegramLoginButton = ({ className }: IProps) => {
  const { login, isPending, error } = useTelegramLogin()

  return (
    <div className={styles.root}>
      <Button
        size="lg"
        fullWidth
        className={className}
        onClick={login}
        disabled={isPending}
        aria-busy={isPending}
      >
        <TelegramIcon />
        {isPending ? 'Входим…' : 'Войти через Telegram'}
      </Button>
      {error && <ErrorText className={styles.error}>{error}</ErrorText>}
    </div>
  )
}
