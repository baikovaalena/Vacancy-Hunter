import { MAX_PDF_SIZE_MB } from '@/entities/resume'
import { ApiError } from '@/shared/api'

export const TOO_LARGE_MESSAGE = `Файл больше ${MAX_PDF_SIZE_MB} МБ. Загрузите файл поменьше.`

export const getParseErrorMessage = (error: Error) => {
  const status = error instanceof ApiError ? error.status : null

  if (status === 400) {
    return 'Не похоже на резюме. Загрузите PDF с резюме или заполните вручную.'
  }

  if (status === 413) {
    return TOO_LARGE_MESSAGE
  }

  if (status === 429) {
    return 'На сегодня лимит распознаваний исчерпан. Попробуйте завтра или заполните вручную.'
  }

  return 'Не удалось прочитать файл. Попробуйте ещё раз или заполните вручную.'
}
