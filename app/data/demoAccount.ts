import type { Attendance, CommunityMembership, EventRegistration, Redemption, UserAccount } from '~/types/lifestyle'

/**
 * Akun contoh untuk status "Login" & "Member" di kontrol pratinjau. Semua data fiktif
 * (nama, email, nomor member) — tidak merujuk ke member BRC sungguhan. Ganti dengan data akun dari backend.
 */
export const demoUser: UserAccount = {
  id: 'demo-user',
  name: 'Member SIRKEL',
  email: 'member@sirkel.test',
  city: 'Jakarta',
  instagram: '@member.sirkel',
  joinedAt: '2026-07-01',
  interests: ['sports', 'social'],
  notifications: { events: true, community: true, partner: false },
}

export const demoMemberships: CommunityMembership[] = [
  { communityId: 'brc', status: 'member', statusLabel: 'Member', memberNo: 'BRC-0001', since: '2026-07-10', why: 'Lari bikin kepala lebih jernih.' },
]

/** Belum ada BRC Monthly Run yang registrasinya dibuka, jadi belum ada pendaftaran */
export const demoRegistrations: EventRegistration[] = []

/** 2 dari 3 run terverifikasi menuju Active Member (BRC Monthly Run Vol.06 & Vol.07 di events.json) */
export const demoAttendance: Attendance[] = [
  { eventId: 'brc-v06', communityId: 'brc', date: '2026-07-24', volume: '06', verified: true },
  { eventId: 'brc-v07', communityId: 'brc', date: '2026-09-20', volume: '07', verified: true },
]

export const demoRedemptions: Redemption[] = []
