/**
 * Bentuk file JSON konten situs (folder `public/sirkel/`).
 * Struktur folder mengikuti rancangan tim:
 *
 *   sirkel/
 *     homepage.json                    → SirkelHomepage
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

/** sirkel/homepage.json — beranda */
export interface SirkelHomepage {
  hero: {
    title: string
    /** Bagian akhir judul yang diberi warna aksen */
    highlight: string
    lede: string
    image: Photo
  }
  /** Event milik Kompas (bukan komunitas), mis. The Ultimate 10K Series dan Borobudur Marathon */
  events: EventItem[]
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
