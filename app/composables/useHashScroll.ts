/** Gulir ke #anchor saat halaman dibuka atau hash berubah (mis. dari mega menu). */
export function useHashScroll() {
  const route = useRoute()
  function go(hash: string) {
    if (!hash)
      return
    setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250)
  }
  onMounted(() => go(route.hash))
  watch(() => route.hash, go)
}
