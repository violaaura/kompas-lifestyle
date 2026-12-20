import type { CommunitySection } from '~/types/lifestyle'

// 4 tab: tiap tab punya tugas sendiri, tidak mengulang isi tab lain
export const sectionLabels: Record<CommunitySection, { label: string, path: string, icon: string }> = {
  overview: { label: 'Ringkasan', path: '', icon: 'lucide:layout-dashboard' },
  activities: { label: 'Kegiatan', path: '/activities', icon: 'lucide:calendar-days' },
  membership: { label: 'Keanggotaan', path: '/membership', icon: 'lucide:id-card' },
  about: { label: 'Panduan', path: '/about', icon: 'lucide:shield-check' },
}

/**
 * Data komunitas aktif berdasarkan slug di URL.
 * Bila `section` diberikan dan komunitas tidak memakainya, halaman 404.
 */
export function useCommunityHub(section?: CommunitySection) {
  const route = useRoute()
  const { communityBySlug } = useCatalog()
  const community = computed(() => communityBySlug(String(route.params.slug)))
  if (!community.value || (section && !community.value.sections.includes(section)))
    throw createError({ statusCode: 404, statusMessage: 'Halaman komunitas tidak ditemukan', fatal: true })
  const c = community.value
  const { to } = useConcept()
  const hubPath = (path = '') => to(`/communities/${c.slug}${path}`)
  return { community: c, hubPath }
}
