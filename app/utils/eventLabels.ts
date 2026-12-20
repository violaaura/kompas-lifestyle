import type { AccessLabel, EventItem } from '~/types/lifestyle'

export const statusLabel: Record<EventItem['status'], string> = {
  open: 'Registrasi dibuka',
  soon: 'Segera dibuka',
  scheduled: 'Terjadwal',
  waitlist: 'Waitlist',
  closed: 'Ditutup',
  past: 'Sudah lewat',
}

export const statusTone: Record<EventItem['status'], 'success' | 'warning' | 'neutral' | 'muted' | 'brand'> = {
  open: 'success',
  soon: 'brand',
  scheduled: 'brand',
  waitlist: 'warning',
  closed: 'muted',
  past: 'muted',
}

export const accessText: Record<AccessLabel, string> = {
  'free': 'Gratis',
  'paid': 'Berbayar · info menyusul',
  'members-only': 'Khusus member',
  'subscribers-only': 'Khusus subscriber (simulasi)',
  'member-quota': 'Kuota member',
  'open': 'Terbuka umum',
}
