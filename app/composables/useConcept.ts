/**
 * Token visual situs (KV Creative · Cobalt) dan pembuat tautan internal.
 * `ui` berisi kumpulan kelas Tailwind per peran (judul, kartu, chip, input, dst.) — lihat utils/conceptUi.ts.
 */
export function useConcept() {
  const ui = computed(() => conceptUi)
  /** Tautan internal: to('/events') → '/events', to() → '/' */
  const to = (path = '') => path || '/'
  return { ui, to }
}
