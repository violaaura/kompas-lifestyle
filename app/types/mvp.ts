import type { EventItem, Photo } from '~/types/lifestyle'

/** Tipe tambahan (event, panduan komunitas), di atas tipe dasar lifestyle.ts. */

export interface EventCoverage {
  title: string
  outlet: string
  url: string
  publishedAt: string
  kind?: 'berita' | 'advertorial'
}

/** scheduled = tanggal pasti, tapi status registrasi mengikuti kanal resmi penyelenggara */
export type MvpEventStatus = EventItem['status'] | 'scheduled'

export interface MvpEvent extends Omit<EventItem, 'status'> {
  status: MvpEventStatus
  /** Event yang digelar Kompas (bukan komunitas): tanpa halaman detail, langsung ke landing page resmi */
  officialUrl?: string
  /** Event induk sebuah seri (mis. The Ultimate 10K Series) */
  seriesId?: string
  /** Urutan di dalam seri, mulai 1 */
  seriesOrder?: number
  gallery?: Photo[]
  /** true = foto galeri masih ilustrasi, bukan dokumentasi event */
  galleryIsIllustration?: boolean
  /** Liputan editorial yang sudah tayang (kompas.com / kompas.id) */
  coverage?: EventCoverage[]
  /** Cerita komunitas yang membahas event ini */
  storySlug?: string
  /** Cara mencari foto sendiri di galeri: nomor BIB (lari) atau nama (kegiatan lain) */
  photoSearch?: 'bib' | 'name'
  /** Angka partisipasi resmi (mis. dari BRC Member Hub) */
  stats?: string
  /** Tampil di "Sorotan" beranda (portofolio & momen) */
  highlight?: boolean
  /** Portofolio event Kompas: kategori untuk filter (mis. 'Lari', 'Musik & diskusi'). Bisa milik komunitas mana pun. */
  portfolio?: string
}

/** Konten komunitas khusus MVP: suara komunitas, cara ikut, aturan, FAQ */
export interface MvpCommunityGuide {
  /** Kalimat khas komunitas (boleh bahasa komunitas itu sendiri) */
  voice: string
  about: string
  values: { title: string, body: string }[]
  /** Kegiatan rutin (program yang berulang). Sesi bertanggal = event dengan programId yang sama. */
  routines: MvpRoutine[]
  howTo: { title: string, body: string }[]
  milestone?: { title: string, body: string }
  rules: string[]
  faq: { q: string, a: string }[]
  /** true = FAQ/aturan masih draft, menunggu konfirmasi pengelola */
  draft: boolean
  motto?: string
  social?: { label: string, url: string }
}

export interface MvpRoutine {
  title: string
  cadence: string
  body?: string
  programId?: string
  /** Belum berjalan (mis. Training BRC: coming soon) */
  soon?: boolean
}
