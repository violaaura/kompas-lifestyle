# Lisensi & Kredit Aset

SIRKEL hanya memakai aset dengan lisensi yang jelas.

## Font (Google Fonts, SIL Open Font License 1.1)

| Font | Dipakai di | Lisensi |
|---|---|---|
| Plus Jakarta Sans | Satu-satunya keluarga font situs (didesain Tokotype, Jakarta) | SIL OFL 1.1 |

Teks lisensi: https://openfontlicense.org — font dimuat dari fonts.googleapis.com, tidak di-bundle.

## Ikon

- Lucide — ISC License (https://lucide.dev/license), lewat `@iconify-json/lucide` (ISC) dan `@nuxt/icon` (MIT).

## Logo

- Wordmark SIRKEL & favicon: dari SIRKEL Branding Deck (tim Harian Kompas), digambar ulang sebagai SVG di `app/components/lifestyle/Logo.vue` dan `public/img/brand/favicon.svg`.
- Logo KOMPAS.id: dari CDN resmi `https://cdn-www.kompas.id/assets/kompas-logo-masthead.svg`, disalin ke `public/img/brand/kompas-id*.svg`.
- Logo BRC: aset asli dari BRC Membership Passport (`public/img/communities/brc-logo.png`), tidak digambar ulang.

## Dependensi utama

| Paket | Lisensi |
|---|---|
| nuxt, vue, pinia, @vueuse/nuxt, @nuxtjs/tailwindcss, tailwindcss, @nuxt/image, @nuxt/icon, date-fns | MIT |
| @iconify-json/lucide | ISC |
| @kompasid/colors | ISC (paket internal Kompas) |
| @kompasid/ui-library | Paket internal Kompas — tidak mencantumkan field lisensi |

## Foto — Unsplash License

Semua foto dipilih dari Unsplash dengan filter lisensi **Free** (bukan Unsplash+), di bawah Unsplash License (https://unsplash.com/license): boleh dipakai gratis untuk komersial maupun non-komersial, tanpa izin, atribusi tidak wajib (tetap dicantumkan di sini). Foto ditampilkan langsung dari images.unsplash.com.

| Key | ID file | Halaman foto |
|---|---|---|
| runRiver | photo-1739368732843-800f36a9b7d0 | https://unsplash.com/photos/a-group-of-people-running-down-a-street-next-to-a-river-k27fjLXCuuo |
| cafeFour | photo-1790749870680-9f1918813d91 | https://unsplash.com/photos/people-talking-at-cafe-table-U53SkA9ds7E |
| panelTalk | photo-1772690445981-78b22eacda4b | https://unsplash.com/photos/panel-discussion-with-speakers-and-audience-at-a-table-3BwoM8zNYwo |

Foto BRC, event Kompas, dan produk Gerai Kompas adalah aset resmi Kompas (lihat JSON di `public/sirkel/` dan `app/data/merch.ts`).
