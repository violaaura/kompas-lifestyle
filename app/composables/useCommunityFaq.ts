import type { Community } from '~/types/lifestyle'

export interface CommunityFaq {
  q: string
  a: string
}

/**
 * FAQ tiap komunitas berbeda. BRC memakai FAQ kurasi (BRC Member Hub);
 * komunitas lain disusun dari data komunitas itu sendiri (siapa, cara gabung, biaya, kegiatan rutin, progres).
 */
export function useCommunityFaq(community: Community) {
  const { programs } = useCatalog()
  const faqs = computed<CommunityFaq[]>(() => {
    // Komunitas dengan panduan.json memakai FAQ kurasi dari JSON
    const curated = useSirkelStore().community(community.id)?.guidebook.faq
    if (curated)
      return curated
    const j = community.join
    const list: CommunityFaq[] = [
      { q: `Siapa yang bisa ikut ${community.shortName}?`, a: j.who },
      { q: 'Bagaimana cara bergabung?', a: [j.mechanism, ...j.steps.map((st, i) => `${i + 1}. ${st.title} — ${st.body}`)].filter(Boolean).join('\n') },
      { q: 'Apakah ada biaya?', a: j.pricingNote },
    ]
    const own = programs.filter(p => p.communityId === community.id)
    if (own.length)
      list.push({ q: 'Kegiatan apa saja yang rutin diadakan?', a: `${own.map(p => `${p.title} (${p.cadence})`).join(', ')}.` })
    if (community.progression)
      list.push({ q: `Bagaimana menjadi ${community.progression.milestoneLabel}?`, a: community.progression.steps.map(st => `${st.title} — ${st.body}`).join('\n') })
    if (j.notes.length)
      list.push({ q: 'Ada hal lain yang perlu saya tahu?', a: j.notes.join('\n') })
    list.push({ q: 'Kalau batal datang?', a: 'Kabari pengelola secepatnya supaya tempatmu bisa dipakai orang lain.' })
    if (community.social?.instagram)
      list.push({ q: 'Di mana kabar terbaru diumumkan?', a: `Di hub ${community.shortName} di SIRKEL dan Instagram ${community.social.instagram}.` })
    return list.filter(f => f.a?.trim())
  })
  return { faqs }
}
