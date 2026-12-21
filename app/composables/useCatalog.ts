import { interests as allInterests } from '~/data/interests'
import type { EventItem } from '~/types/lifestyle'

const TODAY = '2026-11-28'

/**
 * Satu pintu akses data. Semua konten dibaca dari JSON di folder sirkel/ (lihat stores/useSirkelStore.ts):
 * - homepage.json: event milik Kompas (tanpa komunitas), mis. The Ultimate 10K Series & Borobudur Marathon
 * - community/<slug>/*.json: profil, kegiatan, keanggotaan, dan panduan tiap komunitas
 * Komunitas baru cukup ditambah foldernya (dan didaftarkan di JSON_COMMUNITIES pada store).
 */
export function useCatalog() {
  const sirkel = useSirkelStore()
  // Tanpa penanda konten contoh di teks
  const tidy = <T>(v: T): T => cleanCopy(v)
  const content = Object.values(sirkel.communities)
  const communities = tidy(Object.keys(sirkel.communities).map(id => sirkel.communityProfile(id)!))
  // Event komunitas (events.json) + event Kompas (homepage.json)
  const events: EventItem[] = [...content.flatMap(c => c.events.events), ...(sirkel.homepage?.events ?? [])]
  const programs = tidy(content.flatMap(c => c.events.programs))
  const rewards = tidy(content.flatMap(c => c.membership.rewards))
  const benefits = tidy(content.flatMap(c => c.membership.benefits))
  const interests = allInterests.filter(i => communities.some(c => c.interest === i.id))
  const activeCommunities = communities.filter(c => c.status === 'active')
  const isUpcoming = (e: EventItem) => e.status !== 'past' && e.startsAt.slice(0, 10) >= TODAY
  const sortByDate = (list: EventItem[], dir: 1 | -1 = 1) => [...list].sort((a, b) => dir * a.startsAt.localeCompare(b.startsAt))

  // Halaman "Komunitas": hub komunitas pertama yang aktif (BRC); tidak ada halaman direktori
  const communitiesPath = activeCommunities[0] ? `/communities/${activeCommunities[0].slug}` : '/'

  const communityById = (id: string | null) => communities.find(c => c.id === id) ?? null
  const communityBySlug = (slug: string) => communities.find(c => c.slug === slug && c.status === 'active') ?? null
  const eventBySlug = (slug: string) => events.find(e => e.slug === slug) ?? null
  const eventById = (id: string) => events.find(e => e.id === id) ?? null
  const programById = (id: string) => programs.find(p => p.id === id) ?? null
  // Alamat detail event: event komunitas tinggal di hub komunitasnya (navbar komunitas tetap ada);
  // event tanpa komunitas (race Kompas) di /events/<slug>
  const eventPath = (e: Pick<EventItem, 'slug' | 'communityId'>) => {
    const c = communityById(e.communityId)
    return c?.status === 'active' ? `/communities/${c.slug}/events/${e.slug}` : `/events/${e.slug}`
  }

  // Event yang punya tautan sendiri (race Kompas: situs resmi → tautan registrasi) dibuka di tab baru.
  // Event tanpa tautan sendiri (mis. BRC Monthly Run) ke halaman detail internal:
  // tanggal, venue, jumlah peserta, dan galeri foto event itu.
  const eventUrl = (e: EventItem): string | null =>
    ('officialUrl' in e && typeof e.officialUrl === 'string' ? e.officialUrl : null)
    ?? e.registration.externalUrl
    ?? null
  const eventHref = (e: EventItem) => eventUrl(e) ?? eventPath(e)
  const eventTarget = (e: EventItem) => (eventUrl(e) ? '_blank' : undefined)

  const upcomingEvents = sortByDate(events.filter(isUpcoming))
  const pastEvents = sortByDate(events.filter(e => !isUpcoming(e)), -1)
  // Race portofolio Kompas yang sudah berlangsung (The Ultimate 10K Series, Borobudur Marathon):
  // terbaru dulu, Borobudur Marathon cukup edisi terakhir supaya tidak berulang
  const isRace = (id: string) => /^(?:u10k-|borobudur-marathon)/.test(id)
  const pastRaces = pastEvents.filter(e => isRace(e.id))
    .filter((e, i, all) => !e.id.startsWith('borobudur') || all.findIndex(x => x.id.startsWith('borobudur')) === i)

  return {
    today: TODAY,
    interests,
    communities,
    activeCommunities,
    events,
    programs,
    rewards,
    benefits,
    upcomingEvents,
    pastEvents,
    pastRaces,
    isUpcoming,
    sortByDate,
    communitiesPath,
    communityById,
    communityBySlug,
    eventBySlug,
    eventById,
    programById,
    eventPath,
    eventUrl,
    eventHref,
    eventTarget,
  }
}
