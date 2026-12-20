

/**
 * Partner yang pernah bekerja sama — 15 partner teratas dari daftar tim Kompas (urut sesuai daftar).
 * Logo masih hotlink dari situs resmi/Wikimedia untuk prototipe; untuk produksi simpan di aset sendiri.
 * `darken`: logo resmi hanya tersedia versi terang (putih), digelapkan dengan filter supaya terbaca di kotak terang.
 * `enlarge`: berkas logo punya ruang kosong lebar di sekelilingnya, diperbesar supaya setara dengan logo lain.
 */
export const partners: { name: string, context?: string, logo: string, darken?: boolean, enlarge?: boolean }[] = [
  { name: 'Ganesha Operation', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Ganesha_Operation_Logo.png' },
  { name: 'Hotel Santika', logo: 'https://upload.wikimedia.org/wikipedia/id/f/f1/Santika_Indonesia_logo.jpg' },
  { name: 'McDonald\'s', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg' },
  { name: 'Blibli', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Blibli_%282023%29.svg' },
  { name: 'Kompas.id', logo: 'https://cdn-www.kompas.id/assets/kompas-logo-masthead.svg' },
  { name: 'Gramedia Digital', logo: 'https://static-ebooks.gramedia.net/static/media/logo.5bb4f1f8ffba816ee279.png' },
  { name: 'Vorme Pilates', logo: 'https://vorme.id/images/assets/vorme-logo-rose-new.png' },
  { name: 'Boulder Planet', logo: 'https://static.wixstatic.com/media/7c9bb7_64c5ec2923a3495e8e33c593acc95f80~mv2.png', darken: true },
  { name: 'Rockstar Academy', logo: 'https://rockstaracademy.com/lib/images/logo-rockstar-gym.png' },
  { name: 'Pinhome', logo: 'https://assets.pinhome.id/static/logo.png' },
  { name: 'Topgolf Jakarta', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Topgolf_logo.svg' },
  { name: 'Healthy Go', logo: 'https://healthygo.id/build/assets/hg-green-BA40sTH3.avif', enlarge: true },
  { name: 'Dentalkoe', logo: 'https://dentalkoe.com/wp-content/uploads/2024/03/DentalKOE-6.png' },
  { name: 'Yellow Fit Kitchen', logo: 'https://yellowfitkitchen.com/_next/static/media/yellowfitkitchen-logo-dark.8f178de5.png' },
  { name: 'Bumame', logo: 'https://bumame.com/assets/logo-blue.svg' },
]

/**
 * Merchandise. Tiga koleksi: SIRKEL (umum), merch komunitas, dan Kompas Zine.
 * SEMUA item adalah contoh prototipe (isSample): nama, varian, harga, dan ketersediaan belum dikonfirmasi.
 * Pembelian tidak diproses di SIRKEL; tautan mengarah ke Gerai Kompas.
 * Jersey Member BRC TIDAK dijual — itu reward milestone (lihat rewards di atas).
 */
