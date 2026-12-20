export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  // State akun & membership demo disimpan di browser (localStorage),
  // jadi aplikasi dijalankan sebagai SPA agar tidak ada hydration mismatch.
  ssr: false,
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@vueuse/nuxt', '@nuxt/icon', '@nuxt/image', '@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'SIRKEL',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Prototipe untuk stakeholder — jangan diindeks mesin pencari
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'description', content: 'SIRKEL adalah platform Harian Kompas yang menghubungkan individu melalui minat, aktivitas, dan pengalaman bersama.' },
        { name: 'theme-color', content: '#F6F4EB' },
      ],
      link: [
        // Ikut base URL (mis. /kompas-lifestyle/ di GitHub Pages)
        { rel: 'icon', type: 'image/svg+xml', href: `${process.env.NUXT_APP_BASE_URL ?? '/'}img/brand/favicon.svg` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // Google Fonts, SIL Open Font License 1.1 (lihat LICENSES.md).
        // Plus Jakarta Sans = font situs; sisanya hanya untuk sampul tipografi komunitas (CommunityMark).
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },
  image: {
    // Semua foto berasal dari Unsplash (Unsplash License) — lihat app/data/photos.ts
    provider: 'unsplash',
    // Logo Kompas dari CDN resmi ditampilkan apa adanya (tanpa transformasi)
    none: {},
  },
  vite: {
    optimizeDeps: {
      include: ['date-fns', 'date-fns/locale'],
    },
  },
  icon: {
    serverBundle: 'local',
  },
  runtimeConfig: {
    public: {
      CDN_KOMPAS_ID: process.env.CDN_KOMPAS_ID ?? 'https://cdn-www.kompas.id',
      // Lokasi file JSON konten (struktur folder sirkel/). Kosong = /sirkel di situs ini (public/sirkel).
      SIRKEL_BASE_URL: process.env.SIRKEL_BASE_URL ?? '',
    },
  },
})
