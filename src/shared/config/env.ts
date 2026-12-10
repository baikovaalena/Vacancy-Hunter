export const API_URL: string = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')

export const TELEGRAM_BOT_ID: string | undefined = import.meta.env.VITE_TELEGRAM_BOT_ID
