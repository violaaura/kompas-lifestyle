/**
 * Muat konten JSON (folder sirkel/) sebelum halaman pertama dirender.
 * Kalau gagal (offline, file hilang, server JSON mati), aplikasi tetap jalan dan
 * layouts/default.vue menampilkan error state dengan tombol "Coba lagi".
 */
export default defineNuxtPlugin({
  name: 'sirkel',
  async setup() {
    try {
      await useSirkelStore().load()
    }
    catch (error) {
      console.error('[sirkel] Konten JSON gagal dimuat', error)
    }
  },
})
