import type { Attendance, CommunityMembership, Entitlement, EventRegistration, Redemption, UserAccount } from '~/types/lifestyle'
import { demoAttendance, demoMemberships, demoRedemptions, demoRegistrations, demoUser } from '~/data/demoAccount'

interface SessionState {
  user: UserAccount | null
  memberships: CommunityMembership[]
  registrations: EventRegistration[]
  attendance: Attendance[]
  redemptions: Redemption[]
  /** Langganan berbayar per komunitas (simulasi) — terpisah dari membership */
  entitlements: Entitlement[]
}

const emptyState = (): SessionState => ({ user: null, memberships: [], registrations: [], attendance: [], redemptions: [], entitlements: [] })

/**
 * Mock auth & membership. Satu akun SIRKEL → banyak membership komunitas.
 * Disimpan di localStorage; tidak ada identity provider sungguhan.
 */
export const useAuthStore = defineStore('auth', () => {
  const session = useLocalStorage<SessionState>('kl-ls-session', emptyState(), { mergeDefaults: true })

  const user = computed(() => session.value.user)
  const isSignedIn = computed(() => session.value.user !== null)
  const memberships = computed(() => session.value.memberships)
  const registrations = computed(() => session.value.registrations.filter(r => r.state !== 'cancelled'))
  const attendance = computed(() => session.value.attendance)
  const redemptions = computed(() => session.value.redemptions)
  const entitlements = computed(() => session.value.entitlements.filter(e => e.status === 'active'))

  /** Skenario "Member": masuk sebagai akun demo (data deterministik di data/demoAccount.ts) */
  function signInDemo() {
    session.value = {
      user: { ...demoUser },
      memberships: demoMemberships.map(m => ({ ...m })),
      registrations: demoRegistrations.map(r => ({ ...r })),
      attendance: demoAttendance.map(a => ({ ...a })),
      redemptions: demoRedemptions.map(r => ({ ...r })),
      entitlements: [],
    }
  }

  function entitlementFor(communityId: string) {
    return session.value.entitlements.find(e => e.communityId === communityId && e.status === 'active') ?? null
  }
  function isSubscriber(communityId: string) {
    return !!entitlementFor(communityId)
  }
  /** Simulasi langganan: hanya untuk satu komunitas, tanpa pembayaran */
  function subscribe(communityId: string) {
    session.value.entitlements = session.value.entitlements.filter(e => e.communityId !== communityId)
    session.value.entitlements.push({ communityId, status: 'active', since: new Date().toISOString().slice(0, 10), simulated: true })
  }
  function cancelSubscription(communityId: string) {
    const e = session.value.entitlements.find(x => x.communityId === communityId)
    if (e)
      e.status = 'cancelled'
  }

  function registerAccount(name: string, email: string, city: string) {
    session.value = {
      ...emptyState(),
      user: {
        id: `user-${Date.now()}`,
        name,
        email,
        city,
        instagram: '',
        joinedAt: new Date().toISOString().slice(0, 10),
        interests: [],
        notifications: { events: true, community: true, partner: false },
      },
    }
  }

  /** Skenario "Login": akun demo yang sudah masuk, tapi belum jadi member komunitas mana pun */
  function signInAccountOnly() {
    session.value = { ...emptyState(), user: { ...demoUser } }
  }

  function signOut() {
    session.value = emptyState()
  }

  function membershipFor(communityId: string) {
    return session.value.memberships.find(m => m.communityId === communityId) ?? null
  }

  function joinCommunity(communityId: string, why?: string) {
    if (membershipFor(communityId))
      return
    const isBrc = communityId === 'brc'
    session.value.memberships.push({
      communityId,
      // BRC: aplikasi dikurasi — status awal "applicant" (pendaftar), bukan langsung member
      status: isBrc ? 'applicant' : 'regular',
      statusLabel: isBrc ? 'Pendaftar · menunggu kurasi' : 'Regular Member',
      since: new Date().toISOString().slice(0, 10),
      why,
    })
  }

  function leaveCommunity(communityId: string) {
    session.value.memberships = session.value.memberships.filter(m => m.communityId !== communityId)
  }

  function registrationFor(eventId: string) {
    return session.value.registrations.find(r => r.eventId === eventId && r.state !== 'cancelled') ?? null
  }

  function registerEvent(eventId: string, via: string, state: EventRegistration['state'] = 'registered') {
    session.value.registrations = session.value.registrations.filter(r => r.eventId !== eventId)
    session.value.registrations.push({ eventId, via, state, registeredAt: new Date().toISOString().slice(0, 10) })
  }

  function cancelRegistration(eventId: string) {
    const reg = session.value.registrations.find(r => r.eventId === eventId)
    if (reg)
      reg.state = 'cancelled'
  }

  function verifiedCount(communityId: string) {
    return session.value.attendance.filter(a => a.communityId === communityId && a.verified).length
  }

  function updateProfile(patch: Partial<Pick<UserAccount, 'name' | 'city' | 'instagram'>>) {
    if (session.value.user)
      session.value.user = { ...session.value.user, ...patch }
  }

  function toggleNotification(key: keyof UserAccount['notifications']) {
    if (session.value.user)
      session.value.user.notifications[key] = !session.value.user.notifications[key]
  }

  function resetDemo() {
    signInDemo()
  }

  return {
    session, user, isSignedIn, memberships, registrations, attendance, redemptions, entitlements,
    entitlementFor, isSubscriber, subscribe, cancelSubscription,
    signInDemo, signInAccountOnly, registerAccount, signOut, membershipFor, joinCommunity, leaveCommunity,
    registrationFor, registerEvent, cancelRegistration, verifiedCount, updateProfile,
    toggleNotification, resetDemo,
  }
})
