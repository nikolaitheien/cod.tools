import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

export function formatYearMonthIso(isoYearMonth: string) {
  if (typeof isoYearMonth !== 'string' || !/^\d{4}-\d{2}$/.test(isoYearMonth))
    return isoYearMonth

  const [y, m] = isoYearMonth.split('-').map(Number)
  if (!Number.isFinite(y) || !Number.isFinite(m) || m < 1 || m > 12)
    return isoYearMonth

  const dt = new Date(Date.UTC(y, m - 1, 1))
  return new Intl.DateTimeFormat(undefined, {
    month: 'long',
    year: 'numeric',
  }).format(dt)
}
