import type { ITelegramAuthData } from './types'

const WIDGET_SRC = 'https://telegram.org/js/telegram-widget.js?22'

let widgetPromise: Promise<void> | null = null

/** Загружает скрипт виджета заранее, чтобы по клику окно открылось сразу */
export const preloadTelegramWidget = (): Promise<void> => {
  widgetPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = WIDGET_SRC
    script.onload = () => resolve()
    script.onerror = () => {
      widgetPromise = null
      script.remove()
      reject(new Error('Не удалось загрузить Telegram'))
    }
    document.head.append(script)
  })
  return widgetPromise
}

/**
 * Открывает окно авторизации Telegram. Возвращает null, если пользователь закрыл окно.
 * Вызывать прямо в обработчике клика: если скрипт уже загружен, await не выполняется,
 * окно открывается синхронно, и браузер не заблокирует его как всплывающее.
 */
export const requestTelegramAuth = async (botId: string): Promise<ITelegramAuthData | null> => {
  if (!window.Telegram?.Login) {
    await preloadTelegramWidget()
  }

  return new Promise((resolve, reject) => {
    const login = window.Telegram?.Login
    if (!login) {
      reject(new Error('Не удалось загрузить Telegram'))
      return
    }
    login.auth({ bot_id: botId, lang: 'ru' }, (data) => resolve(data || null))
  })
}
