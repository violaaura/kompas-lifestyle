# SIRKEL by Harian Kompas — web

Platform komunitas dari Harian Kompas (tahap awal: Blueprint Running Crew + event Kompas). KV & logo mengikuti SIRKEL Branding Deck.

Isi: beranda, hub komunitas BRC (Ringkasan, Kegiatan, Keanggotaan + Digital Passport, Panduan), event Kompas, merchandise (ke Gerai Kompas), partnership B2B dengan form inquiry, masuk/daftar, dan area akun.

Pratinjau: https://violaaura.github.io/kompas-lifestyle/lifestyle/ (hasil build di branch `gh-pages`)

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Kontrol pratinjau di kiri bawah mengganti status user (Tamu, Login, Member) untuk melihat tiap kondisi halaman; kontrol ini bukan bagian produk.

Build statis (SPA): `npm run generate` → hasil di `.output/public`. Untuk subfolder (mis. GitHub Pages), isi `NUXT_APP_BASE_URL=/nama-repo/`.

## Konten JSON (`public/sirkel/`)

Semua konten dibaca dari file JSON saat aplikasi dibuka (`app/plugins/sirkel.ts` → `app/stores/useSirkelStore.ts`). Bentuk tiap file ada di `app/types/sirkel.ts`. Kalau JSON gagal dimuat, halaman menampilkan state "Konten belum bisa dimuat" dengan tombol coba lagi.

```
public/sirkel/
  partnership.json                teks pembuka, logo partner, dan pertanyaan form inquiry
  homepage.json                   hero beranda, section Komunitas, + event Kompas (The Ultimate 10K Series, Borobudur Marathon)
  eventpage.json                  halaman Event: hero + daftar event (eventIds, urutan tampil) + empty state
  community/brc/
    homepage.json                 profil BRC + video/foto hero
    events.json                   kegiatan rutin (programs) + BRC Monthly Run
    keanggotaan.json              cara gabung, passport, benefit, reward, panduan member
    panduan.json                  nilai, aturan, FAQ
    asset/volume-1/, volume-2/    galeri foto BRC Monthly Run Vol.1 & Vol.2
```

Untuk memindahkan JSON ke server/CDN lain, isi env `SIRKEL_BASE_URL` (mis. `https://cdn.example.com/sirkel`). Kosong = `/sirkel` di situs ini.
Komunitas baru: tambah folder `community/<slug>/` dengan empat file yang sama, lalu daftarkan slug-nya di `JSON_COMMUNITIES` (`app/stores/useSirkelStore.ts`).

Race Kompas mengarah ke situs resminya (tab baru); event komunitas tanpa tautan sendiri (BRC Monthly Run) membuka halaman detail internal. Lihat `eventUrl` di `app/composables/useCatalog.ts`.

## Struktur singkat

| Folder | Isi |
|---|---|
| `app/pages/` | Halaman: beranda, `communities/[slug]` (hub komunitas), `events`, `merch`, `partnership`, `login`, `account` |
| `app/components/` | Komponen per fitur (`base/` = atom) |
| `app/composables/useCatalog.ts` | Satu pintu akses data (JSON) — ganti dengan API nanti |
| `app/data/` | Data statis non-JSON: merchandise Gerai Kompas, kategori minat, akun contoh untuk status Member |
| `app/stores/` | `useSirkelStore` (konten JSON), `useAuthStore` (sesi di localStorage, belum ada identity provider) |
| `app/utils/conceptUi.ts` | Kumpulan kelas Tailwind per peran (judul, kartu, chip, input) |

## Yang belum ada (perlu backend)

- Login/daftar dan keanggotaan masih simulasi di localStorage (`useAuthStore`).
- Form partnership belum mengirim ke mana pun.
- Verifikasi run untuk Digital Passport masih dari akun contoh (`app/data/demoAccount.ts`).

## Standar

Project ini mengikuti standar Kompas Nuxt 4 (lihat `CLAUDE.md`): `<script setup lang="ts">`, Tailwind + preset `@kompasid/colors`, `@kompasid/ui-library`, Pinia, lint `@antfu/eslint-config` (`npx eslint .`).

Lisensi font, ikon, logo, dan foto: lihat `LICENSES.md`.
