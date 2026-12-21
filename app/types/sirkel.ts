/**
 * Bentuk file JSON konten situs (folder `public/sirkel/`).
 * Struktur folder mengikuti rancangan tim:
 *
 *   sirkel/
 *     homepage.json                    → SirkelHomepage
 *     partnership.json                 → SirkelPartnership
 *     eventpage.json                   → SirkelEventPage
 *     community/brc/
 *       homepage.json                  → CommunityHomepage
 *       events.json                    → CommunityEvents
 *       keanggotaan.json               → CommunityMembershipContent (beda dari CommunityMembership di lifestyle.ts = status member user)
 *       panduan.json                   → CommunityGuidebook
 *       asset/volume-1, volume-2       → galeri foto BRC Monthly Run Vol.1 dan Vol.2
 */
import type { Benefit, Community, EventItem, MemberBenefit, Photo, Program, Reward } from '~/types/lifestyle'
import type { MvpCommunityGuide } from '~/types/mvp'
import type { CommunityFaq } from '~/composables/useCommunityFaq'

/** sirkel/partnership.json — halaman Partnership: teks pembuka, logo partner, dan pertanyaan form inquiry */
export interface SirkelPartnership {
  intro: { title: string, lede: string, partnersLabel: string }
  partners: PartnerLogo[]
  form: PartnershipFormContent
}

export interface PartnerLogo {
  name: string
  /** URL logo (situs resmi / Wikimedia) */
  logo: string
  context?: string
  /** Logo hanya tersedia versi terang: digelapkan supaya terbaca di kotak terang */
  darken?: boolean
  /** Berkas logo punya ruang kosong lebar: diperbesar supaya setara logo lain */
  enlarge?: boolean
}

export type PartnershipOrigin = 'external' | 'internal'

export interface PartnershipQuestion {
  /** Nama field yang dikirim */
  key: string
  label: string
  /** textarea = pesan panjang; email & tel divalidasi formatnya */
  type: 'text' | 'email' | 'tel' | 'textarea'
  placeholder?: string
  autocomplete?: string
  required: boolean
  /** Pesan bila kosong / formatnya salah */
  error: string
}

export interface PartnershipFormContent {
  title: string
  originLabel: string
  origins: { id: PartnershipOrigin, title: string, body: string }[]
  questions: PartnershipQuestion[]
  consent: string
  submitLabel: string
}

/** sirkel/homepage.json — beranda */
export interface SirkelHomepage {
  hero: {
    title: string
    /** Bagian akhir judul yang diberi warna aksen */
    highlight: string
    lede: string
    image: Photo
  }
  /** Section "Komunitas" di beranda: satu item = sorotan besar (foto + ringkasan), lebih dari satu = daftar */
  communities: {
    title: string
    linkLabel: string
    items: HomeCommunityItem[]
  }
  /** Event milik Kompas (bukan komunitas), mis. The Ultimate 10K Series dan Borobudur Marathon */
  events: EventItem[]
}

export interface HomeCommunityItem {
  /** slug komunitas, mis. "brc" (harus ada di folder community/) */
  community: string
  /** Foto sorotan; kosong = foto sampul komunitas */
  image?: Photo
  /** Ringkasan di bawah nama; kosong = ringkasan komunitas */
  description?: string
  ctaLabel?: string
}

/** eventpage.json — halaman Event: hero dan daftar event yang ditampilkan */
export interface SirkelEventPage {
  hero: {
    /** Label kecil di atas judul (mis. "Segera hadir"); kosong = disembunyikan */
    badge?: string
    title: string
    lede: string
    /** src: path di public/ (mis. /img/events/...) atau URL lengkap */
    image: Photo
  }
  list: {
    title: string
    /** id event (dari homepage.json atau community/<slug>/events.json), tampil sesuai urutan */
    eventIds: string[]
    pastBadge: string
    empty: { title: string, body: string }
  }
}

/** community/<slug>/homepage.json — profil & media halaman Ringkasan komunitas */
export interface CommunityHomepage {
  community: Omit<Community, 'values' | 'join' | 'guidelines' | 'subscription' | 'progression'>
  media: {
    /** URL video highlight di hero komunitas */
    video: string
    running: Photo
    members: Photo
    stats: { value: string, label: string }[]
  }
}

/** community/<slug>/events.json — kegiatan rutin & event komunitas */
export interface CommunityEvents {
  programs: Program[]
  events: EventItem[]
}

/** community/<slug>/keanggotaan.json — cara gabung, passport, benefit, dan reward */
export interface CommunityMembershipContent {
  join: Community['join']
  progression?: Community['progression']
  subscription?: Community['subscription']
  memberBenefits: MemberBenefit[]
  benefits: Benefit[]
  rewards: Reward[]
  guide: MvpCommunityGuide
}

/** community/<slug>/panduan.json — nilai, aturan, dan FAQ komunitas */
export interface CommunityGuidebook {
  values: Community['values']
  guidelines: Community['guidelines']
  faq: CommunityFaq[]
}

export interface CommunityContent {
  homepage: CommunityHomepage
  events: CommunityEvents
  membership: CommunityMembershipContent
  guidebook: CommunityGuidebook
}
