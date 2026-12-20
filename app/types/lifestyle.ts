/**
 * Model data SIRKEL.
 * Entitas sengaja dipisah (akun, komunitas, membership, event, registrasi,
 * kehadiran, milestone, reward, benefit partner) supaya komunitas baru
 * bisa ditambahkan tanpa mengubah struktur.
 */

export type InterestId = 'sports' | 'social' | 'arts' | 'learning' | 'outdoor' | 'food'

export interface Interest {
  id: InterestId
  label: string
  short: string
  icon: string
}

export interface Photo {
  /** ID file Unsplash, mis. `photo-1552674605-db6ffd4facb5` */
  src: string
  alt: string
  /** Halaman foto di Unsplash (untuk kredit) */
  page: string
}

/** Section yang bisa diaktifkan per komunitas — tidak semua komunitas memakai semuanya */
export type CommunitySection =
  | 'overview'
  | 'activities'
  | 'membership'
  | 'about'

export type CommunityStatus = 'active' | 'coming-soon'

export interface CommunityValue {
  title: string
  body: string
}

export interface GuidelineRule {
  title: string
  body: string
}

export interface GuidelineGroup {
  id: string
  label: string
  headline: string
  rules: GuidelineRule[]
  note?: string
}

export interface JoinStep {
  title: string
  body: string
}

export interface Community {
  id: string
  slug: string
  name: string
  shortName: string
  status: CommunityStatus
  interest: InterestId
  categoryLabel: string
  tagline: string
  summary: string
  description: string
  /** Teks pendek untuk kartu sorotan di beranda; kosong = kalimat pertama description */
  teaser?: string
  byline?: string
  featured?: boolean
  /** Penanda data yang belum final */
  isDemoContent: boolean
  cover: Photo
  gallery: Photo[]
  sections: CommunitySection[]
  /** Tema visual komunitas di halaman detail */
  theme: 'brc' | 'neutral'
  values: CommunityValue[]
  join: {
    who: string
    mechanism: string
    steps: JoinStep[]
    notes: string[]
    /** Model biaya belum final — selalu tampil sebagai info netral */
    pricingNote: string
  }
  guidelines: GuidelineGroup[]
  social?: { instagram?: string, hashtag?: string }
  /**
   * Kanal resmi milik komunitas di luar SIRKEL (opsional).
   * Hub tetap di dalam platform; tautan ini hanya pelengkap.
   */
  officialLinks?: { label: string, url: string, icon: string }[]
  /** Sistem progres yang dipakai komunitas ini (modular) */
  /**
   * Langganan berbayar per komunitas (SIMULASI). Hanya komunitas yang mengonfigurasi ini
   * yang menampilkan alur langganan. Tidak ada harga; model bisnis belum final.
   * Langganan TIDAK memengaruhi milestone (mis. Active Member BRC).
   */
  subscription?: SubscriptionConfig
  progression?: {
    type: 'stamps'
    label: string
    totalSlots: number
    milestoneAt: number
    milestoneLabel: string
    steps: JoinStep[]
  }
}

export type ProgramCategory = 'run' | 'training' | 'gathering' | 'workshop' | 'social' | 'culture'

export interface Program {
  id: string
  slug: string
  communityId: string
  title: string
  category: ProgramCategory
  categoryLabel: string
  cadence: string
  summary: string
  description: string
  whatToExpect: string[]
  cover: Photo
  popular?: boolean
}

export type RegistrationMode = 'internal' | 'external' | 'curated' | 'info'

export type AccessLabel = 'free' | 'paid' | 'members-only' | 'subscribers-only' | 'member-quota' | 'open'

export interface EventItem {
  id: string
  slug: string
  /** null = event portofolio Kompas, bukan milik satu komunitas */
  communityId: string | null
  organizer: string
  programId?: string
  title: string
  kind: string
  startsAt: string
  endsAt?: string
  /** true = tanggal belum diumumkan; startsAt hanya untuk urutan */
  dateTba?: boolean
  timeLabel: string
  location: string
  city: string
  summary: string
  description: string[]
  eligibility: string[]
  registration: {
    mode: RegistrationMode
    label: string
    detail: string
    externalUrl?: string
  }
  memberAccess?: string
  access: AccessLabel[]
  status: 'open' | 'soon' | 'scheduled' | 'waitlist' | 'closed' | 'past'
  cover: Photo
  featured?: boolean
}

export type RewardKind = 'achievement' | 'community' | 'partner' | 'experience'

export interface Reward {
  id: string
  communityId: string
  kind: RewardKind
  title: string
  body: string
  /** Syarat dalam bahasa manusia */
  requirement: string
  /** Butuh berapa kehadiran terverifikasi; null = tidak berbasis kehadiran */
  threshold: number | null
  /** true = aturan sudah ada di BRC Passport; false = konsep prototipe */
  confirmed: boolean
}

export interface Benefit {
  id: string
  communityId: string
  title: string
  body: string
  source: 'community' | 'partner'
  confirmed: boolean
}

/** Benefit lintas komunitas untuk member SIRKEL (B2C). Semua masih konsep prototipe. */
export interface MemberBenefit {
  id: string
  icon: string
  title: string
  body: string
  /** Catatan batasan supaya tidak menjanjikan hal yang belum dikonfirmasi */
  note?: string
  link?: { label: string, href: string, external?: boolean }
}

/* ---------- Akun (mock) ---------- */

export interface UserAccount {
  id: string
  name: string
  email: string
  city: string
  instagram: string
  joinedAt: string
  interests: InterestId[]
  notifications: { events: boolean, community: boolean, partner: boolean }
}

export type MembershipStatusId = 'applicant' | 'member' | 'active-member' | 'regular'

export interface CommunityMembership {
  communityId: string
  status: MembershipStatusId
  statusLabel: string
  memberNo?: string
  since: string
  why?: string
}

export interface EventRegistration {
  eventId: string
  registeredAt: string
  via: string
  state: 'registered' | 'confirmed' | 'waitlist' | 'cancelled'
}

export interface Attendance {
  eventId: string
  communityId: string
  date: string
  volume?: string
  verified: boolean
}

/** Konfigurasi langganan demo per komunitas */
export interface SubscriptionConfig {
  label: string
  summary: string
  perks: { title: string, body: string, confirmed: boolean }[]
  note: string
}

/**
 * Hak akses berbayar (entitlement) — terpisah dari membership komunitas.
 * Berlaku hanya untuk satu komunitas; tidak membuka akses komunitas lain.
 */
export interface Entitlement {
  communityId: string
  status: 'active' | 'cancelled'
  since: string
  /** Selalu true di prototipe: tidak ada pembayaran sungguhan */
  simulated: true
}

export interface Redemption {
  rewardId: string
  date: string
  state: 'issued' | 'pending-verification'
}
