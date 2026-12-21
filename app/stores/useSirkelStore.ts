import type { CommunityContent, CommunityEvents, CommunityGuidebook, CommunityHomepage, CommunityMembershipContent, SirkelEventPage, SirkelHomepage, SirkelPartnership } from '~/types/sirkel'

/** Komunitas yang kontennya dibaca dari JSON (folder sirkel/community/<slug>/) */
const JSON_COMMUNITIES = ['brc'] as const

/**
 * Konten situs dari file JSON (lihat types/sirkel.ts).
 * Dimuat sekali saat aplikasi dibuka (plugins/sirkel.ts), lalu dibaca sinkron lewat useCatalog().
 * Lokasi JSON: SIRKEL_BASE_URL (env) atau, kalau kosong, folder /sirkel di situs ini.
 */
export const useSirkelStore = defineStore('sirkel', () => {
  const homepage = ref<SirkelHomepage | null>(null)
  const partnership = ref<SirkelPartnership | null>(null)
  const eventPage = ref<SirkelEventPage | null>(null)
  const communities = ref<Record<string, CommunityContent>>({})
  const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')

  async function load() {
    const { app, public: { SIRKEL_BASE_URL } } = useRuntimeConfig()
    const base = (SIRKEL_BASE_URL || `${app.baseURL}sirkel`).replace(/\/$/, '')
    // Server statis bisa membalas 200 dengan halaman HTML untuk file yang tidak ada,
    // jadi isi file diperiksa: harus objek JSON dengan field wajibnya.
    const get = async <T>(path: string, required: string[]): Promise<T> => {
      const data = await $fetch<unknown>(`${base}/${path}`, { responseType: 'json' })
      if (!data || typeof data !== 'object' || required.some(key => !(key in data)))
        throw new Error(`Isi ${path} tidak valid`)
      return data as T
    }
    status.value = 'pending'
    try {
      const [home, partner, evPage, ...entries] = await Promise.all([
        get<SirkelHomepage>('homepage.json', ['hero', 'communities', 'events']),
        get<SirkelPartnership>('partnership.json', ['intro', 'partners', 'form']),
        get<SirkelEventPage>('eventpage.json', ['hero', 'list']),
        ...JSON_COMMUNITIES.map(async (slug) => {
          const [hp, ev, mb, gb] = await Promise.all([
            get<CommunityHomepage>(`community/${slug}/homepage.json`, ['community', 'media']),
            get<CommunityEvents>(`community/${slug}/events.json`, ['programs', 'events']),
            get<CommunityMembershipContent>(`community/${slug}/keanggotaan.json`, ['join', 'memberBenefits', 'benefits', 'rewards', 'guide']),
            get<CommunityGuidebook>(`community/${slug}/panduan.json`, ['values', 'guidelines', 'faq']),
          ])
          return [slug, { homepage: hp, events: ev, membership: mb, guidebook: gb }] as const
        }),
      ])
      homepage.value = home
      partnership.value = partner
      eventPage.value = evPage
      communities.value = Object.fromEntries(entries)
      status.value = 'success'
    }
    catch (error) {
      status.value = 'error'
      throw error
    }
  }

  /** Konten komunitas dari JSON; null kalau komunitas itu belum punya folder JSON */
  const community = (id: string): CommunityContent | null => communities.value[id] ?? null

  /** Objek Community lengkap, dirakit dari homepage + keanggotaan + panduan */
  const communityProfile = (id: string) => {
    const c = community(id)
    if (!c)
      return null
    const { join, progression, subscription } = c.membership
    return { ...c.homepage.community, values: c.guidebook.values, guidelines: c.guidebook.guidelines, join, progression, subscription }
  }

  return { homepage, partnership, eventPage, communities, status, load, community, communityProfile }
})
