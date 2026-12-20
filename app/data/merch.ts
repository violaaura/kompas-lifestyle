/**
 * Data merchandise Gerai Kompas untuk halaman Merch dan beranda.
 * Nama, harga, dan URL bersumber dari gerai.kompas.id (dicek 16 Des 2026, harga bisa berubah).
 * Foto memakai thumbnail resmi Gerai Kompas di CDN assetd.kompas.id.
 * Jangan menambah data karangan di file ini.
 */
export interface LsMerch {
  name: string
  series: string
  price: string
  /** Harga sebelum diskon (harga coret). Isi hanya jika Gerai Kompas sedang memberi diskon. */
  originalPrice?: string
  image: string
  url: string
}

/** Produk nyata di Gerai Kompas, kategori Merchandise. Harga per 16 Des 2026. */
export const merchItems: LsMerch[] = [
  { name: 'Windbreaker Providentia', series: 'Seri Jenama 2026', price: 'Rp379.000', image: 'https://assetd.kompas.id/sd6-sJ1nPcdylnYRFIn2RzYJw9I=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/79/ginee_20260625163151162_2625661105.jpg', url: 'https://gerai.kompas.id/products/windbreaker-providentia-seri-jenama-2026' },
  { name: 'Kaus Kompas.Id Black Gold (Unisex)', series: 'Seri Jenama', price: 'Rp119.000', image: 'https://assetd.kompas.id/QBPI9M1lPlSgyuDsHAngnBZHcv0=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/80/ginee_20260710102600066_8020861612.jpeg', url: 'https://gerai.kompas.id/products/kaus-kompasid-black-gold-unisex-seri-jenama' },
  { name: 'Totebag Filosofi Teras', series: 'Seri Filosofi Teras Cetakan ke-100', price: 'Rp249.000', image: 'https://assetd.kompas.id/QgrlXYQhPXlw-5cktrrExpeSYbg=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/77/ginee_20260625154752930_0893099081.jpg', url: 'https://gerai.kompas.id/products/totebag-filosofi-teras-seri-filosofi-teras-cetakan-ke-100' },
  { name: 'Kaus Filosofi Teras', series: 'Seri Filosofi Teras Cetakan ke-100', price: 'Rp179.000', image: 'https://assetd.kompas.id/e3FiQdrf6kvnfEx8g9X9rQxBgSY=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/76/ginee_20260625154407624_5712745110.jpg', url: 'https://gerai.kompas.id/products/kaus-filosofi-teras-seri-filosofi-teras-cetakan-ke-100' },
  { name: 'Totebag Animal', series: 'Seri Family Friendly Media Vol.3', price: 'Rp199.000', image: 'https://assetd.kompas.id/_HtU4vZn89u5MI2FXwdC81s-96o=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/86/ginee_20260915145810455_0022232421.jpg', url: 'https://gerai.kompas.id/products/totebag-animal-seri-family-friendly-media-vol3' },
  { name: 'Kaus Oplet Vol.2', series: 'Seri Otomotif Jadul Vol.2', price: 'Rp149.000', image: 'https://assetd.kompas.id/ttkZMFOXPM48LGGFVGCz3cRB6Zo=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/82/ginee_20260819103252860_1070420698.jpg', url: 'https://gerai.kompas.id/products/kaus-oplet-vol2-seri-otomotif-jadul-vol2' },
]
export const merchPriceNote = 'Harga sesuai Gerai Kompas per 16 Des 2026 dan bisa berubah.'

/**
 * Merchandise per event — produk nyata di Gerai Kompas (katalog gerai.kompas.id, 16 Des 2026).
 * Urbanazine Vol.2 (Running Issue) dibagikan di Booth Kompas RPC Borobudur Marathon 2026, jadi ikut koleksi event ini.
 */
export interface LsEventMerch extends LsMerch {
  event: string
}
export const eventMerch: LsEventMerch[] = [
  { event: 'Borobudur Marathon', name: 'Decade Baseball Cap', series: 'Seri Borobudur Marathon 2026', price: 'Rp129.000', image: 'https://assetd.kompas.id/PTJ1XG82V392IHtMTFmr5H0xRhc=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/89/ginee_20261120112506176_3772300878.jpg', url: 'https://gerai.kompas.id/products/decade-baseball-cap-seri-borobudur-marathon-2026' },
  { event: 'Friendship Run', name: 'Jersey Purwokerto', series: 'Seri Friendship Run 2025', price: 'Rp275.000', image: 'https://assetd.kompas.id/wenyqDupoxWD84KOKpKaFe81nTg=/480x480/smart/filters:format(webp)/https://d397p2xehoxylc.cloudfront.net/products/69/ginee_20251007093118020_4373280542.jpg', url: 'https://gerai.kompas.id/products/jersey-purwokerto-seri-friendship-run-2025' },
]

/** Kompas Zine — hanya dua volume yang ada. Sampul asli di public/img/zine. */
export interface LsZine extends LsMerch {
  event?: string
}
export const zines: LsZine[] = [
  { name: 'Urbanazine Vol.2 · Running Issue', series: 'Kompas Zine', price: '', image: '/img/zine/urbana-running-issue-1.jpg', url: 'https://gerai.kompas.id/products/urbana-zine-running-issue', event: 'Borobudur Marathon' },
  { name: 'Urbanazine Vol.1 · Coffee Guide', series: 'Kompas Zine · bundling', price: '', image: '/img/zine/urbana-coffee-guide.jpg', url: 'https://gerai.kompas.id/katalog' },
]
