export const MONTH_YEAR_PATTERN = /^(0[1-9]|1[0-2])\.\d{4}$/

export const isoToMonthYear = (isoDate: string) => {
  const [year, month] = isoDate.slice(0, 7).split('-')
  return `${month}.${year}`
}

export const monthYearToIso = (monthYear: string) => {
  const [month, year] = monthYear.split('.')
  return `${year}-${month}-01`
}
