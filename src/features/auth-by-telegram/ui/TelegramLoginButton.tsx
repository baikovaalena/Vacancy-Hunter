import { Button } from '@/shared/ui/button'
import { TelegramIcon } from '@/shared/ui/icons'

interface ITelegramLoginButtonProps {
  className?: string
}

export function TelegramLoginButton({ className }: ITelegramLoginButtonProps) {
  const handleClick = () => {
    // TODO: Telegram Login Widget → POST /auth/telegram,
    // затем переход на /resumes (десктоп) или /onboarding (мобилка).
  }

  return (
    <Button size="lg" fullWidth className={className} onClick={handleClick}>
      <TelegramIcon />
      Войти через Telegram
    </Button>
  )
}
