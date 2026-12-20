import type { Photo } from '~/types/lifestyle'

/**
 * Registri foto. Semua foto diambil dari Unsplash dengan filter lisensi "Free"
 * (bukan Unsplash+), sehingga berada di bawah Unsplash License:
 * https://unsplash.com/license — boleh dipakai untuk komersial, tanpa izin,
 * atribusi tidak wajib tapi dicantumkan di LICENSES.md.
 * Foto tidak diunduh; ditampilkan langsung dari images.unsplash.com.
 */
function u(src: string, slug: string, alt: string): Photo {
  return { src, alt, page: `https://unsplash.com/photos/${slug}` }
}

export const photos = {
  // Halaman Masuk
  runRiver: u('photo-1739368732843-800f36a9b7d0', 'a-group-of-people-running-down-a-street-next-to-a-river-k27fjLXCuuo', 'Kelompok lari di tepi sungai'),
  cafeFour: u('photo-1790749870680-9f1918813d91', 'people-talking-at-cafe-table-U53SkA9ds7E', 'Empat orang mengobrol sambil minum kopi'),
  // Beranda: kartu Partnership
  panelTalk: u('photo-1772690445981-78b22eacda4b', 'panel-discussion-with-speakers-and-audience-at-a-table-3BwoM8zNYwo', 'Diskusi panel dengan penonton'),
} satisfies Record<string, Photo>
