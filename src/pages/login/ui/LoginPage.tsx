import clsx from 'clsx'
import { TelegramLoginButton } from '@/features/auth-by-telegram'
import { LockIcon } from '@/shared/ui/icons'
import { Logo } from '@/shared/ui/logo'
import { LOGIN_STEPS } from '../model/steps'
import styles from './LoginPage.module.scss'

export const LoginPage = () => {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Logo />
      </header>

      <main className={styles.main}>
        <section className={styles.intro}>
          <h1 className={styles.title}>
            Вакансии из ваших <span className="desktop-only">Telegram-</span>каналов — уже с
            сопроводительным
          </h1>
          <p className={styles.lead}>
            <span className="desktop-only">
              Читаем каналы, на которые вы подписаны, сверяем вакансии с вашим резюме и к каждой
              подходящей пишем сопроводительное письмо.
            </span>
            <span className="mobile-only">
              Мы читаем каналы, на которые вы подписаны, находим вакансии под ваше резюме и пишем к
              каждой сопроводительное письмо.
            </span>
          </p>

          <ol className={styles.steps}>
            {LOGIN_STEPS.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  <span className="desktop-only">{String(index + 1).padStart(2, '0')}</span>
                  <span className="mobile-only">{index + 1}</span>
                </span>
                <span className={clsx(styles.stepBody, 'desktop-only')}>
                  <span className={styles.stepTitle}>{step.title}</span>
                  <span className={styles.stepDescription}>{step.description}</span>
                </span>
                <span className={clsx(styles.stepMobileText, 'mobile-only')}>
                  {step.mobileText}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.card} aria-labelledby="login-title">
          <h2 id="login-title" className={styles.cardTitle}>
            Войти
          </h2>
          <p className={styles.cardText}>Аккаунт создастся автоматически при первом входе.</p>
          <TelegramLoginButton className={styles.loginButton} />
          <div className={styles.note}>
            <LockIcon size={18} className={styles.noteIcon} />
            <span>
              Мы только читаем посты в каналах. Ничего не публикуем и не пишем от вашего имени.
            </span>
          </div>
        </section>
      </main>
    </div>
  )
}
