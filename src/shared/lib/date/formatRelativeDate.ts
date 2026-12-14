const DAY_MS = 24 * 60 * 60 * 1000

const daysFormat = new Intl.RelativeTimeFormat('ru', { numeric: 'auto' })
const format = new Intl.RelativeTimeFormat('ru')

const startOfDay = (date: Date) => {
  const result = new Date(date)
  result.setHours(0, 0, 0, 0)
  return result
}

export const formatRelativeDate = (isoDate: string) => {
  const today = startOfDay(new Date())
  const date = startOfDay(new Date(isoDate))
  const days = Math.round((date.getTime() - today.getTime()) / DAY_MS)

  if (days > -30) {
    return daysFormat.format(days, 'day')
  }

  if (days > -365) {
    return format.format(Math.round(days / 30), 'month')
  }

  return format.format(Math.round(days / 365), 'year')
}
