import { format, parseISO } from 'date-fns'
import { id } from 'date-fns/locale'

export function formatDate(iso: string, pattern = 'd MMMM yyyy') {
  return format(parseISO(iso), pattern, { locale: id })
}

export function dateParts(iso: string) {
  const d = parseISO(iso)
  return {
    day: format(d, 'd', { locale: id }),
    month: format(d, 'MMM', { locale: id }),
    weekday: format(d, 'EEEE', { locale: id }),
    year: format(d, 'yyyy', { locale: id }),
  }
}
