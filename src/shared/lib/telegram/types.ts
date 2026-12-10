export interface ITelegramAuthData {
  id: number
  first_name: string
  last_name?: string
  username?: string
  photo_url?: string
  auth_date: number
  hash: string
}

// Скрипт telegram-widget.js кладёт своё API в window.Telegram — описываем его для TypeScript
declare global {
  // eslint-disable-next-line @typescript-eslint/naming-convention -- расширяем встроенный тип, имя менять нельзя
  interface Window {
    Telegram?: {
      Login?: {
        auth(
          options: { bot_id: string; lang?: string },
          callback: (data: ITelegramAuthData | false) => void,
        ): void
      }
    }
  }
}
