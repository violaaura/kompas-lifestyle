import type { Community } from '~/types/lifestyle'
import type { MvpCommunityGuide, MvpRoutine } from '~/types/mvp'

/**
 * Panduan komunitas untuk MVP: satu struktur untuk semua komunitas
 * (suara komunitas · tentang · kegiatan rutin · cara ikut · aturan · FAQ).
 *
 * BRC: dari sirkel/community/brc/keanggotaan.json (field `guide`), bersumber dari BRC Member Hub.
 */

/** Komunitas lain: dibangun dari data komunitas; FAQ generik berlabel draft (bukan aturan resmi) */
function draftGuide(c: Community, routines: MvpRoutine[]): MvpCommunityGuide {
  return {
    voice: c.tagline,
    about: c.summary,
    values: c.values.slice(0, 3),
    routines,
    howTo: c.join.steps.slice(0, 3),
    rules: c.guidelines.flatMap(g => g.rules.map(r => `${r.title}. ${r.body}`)).slice(0, 5),
    faq: [
      { q: `Siapa yang bisa ikut ${c.shortName}?`, a: c.join.who },
      { q: 'Apakah ada biaya?', a: c.join.pricingNote },
      { q: 'Kalau batal datang?', a: 'Kabari pengelola secepatnya supaya kursimu bisa dipakai orang lain.' },
    ],
    draft: true,
  }
}

/** Komunitas dengan keanggotaan.json memakai panduan dari JSON; komunitas lain memakai draf dari datanya sendiri */
export function guideFor(c: Community, routines: MvpRoutine[]): MvpCommunityGuide {
  return useSirkelStore().community(c.id)?.membership.guide ?? draftGuide(c, routines)
}
