/**
 * Kelas visual situs — KV Creative · Cobalt.
 * Satu keluarga font: Plus Jakarta Sans; warna token `kl-*` / `ls-*` di tailwind.config.ts.
 */
export interface ConceptUi {
  page: string
  container: string
  kicker: string
  display: string
  h1: string
  h2: string
  /** Judul section besar ala editorial (beranda MVP) */
  h2xl: string
  h3: string
  body: string
  muted: string
  rule: string
  surface: string
  surfaceAlt: string
  card: string
  cardHover: string
  chip: string
  chipActive: string
  link: string
  input: string
  label: string
  accentText: string
  accentBg: string
  inverse: string
  radius: string
  imgRadius: string
}

export const conceptUi: ConceptUi = {
    page: 'bg-kl-paper text-kl-ink font-dmsans antialiased',
    container: 'max-w-[1280px] mx-auto px-6 md:px-8', // margin kiri-kanan HP 24px
    kicker: 'font-grotesk text-[13px] font-semibold text-kl-cobalt',
    display: 'font-grotesk font-extrabold text-[44px] leading-[1.02] md:text-[64px] tracking-[-0.045em] text-kl-ink',
    h1: 'font-grotesk font-extrabold text-[36px] leading-[1.04] md:text-[52px] tracking-[-0.04em] text-kl-ink',
    h2: 'font-grotesk font-extrabold text-[30px] leading-[1.05] md:text-[40px] tracking-[-0.04em] text-kl-ink',
    h2xl: 'font-grotesk font-extrabold text-[36px] leading-[1] md:text-[52px] lg:text-[60px] tracking-[-0.045em] text-kl-ink',
    h3: 'font-grotesk font-semibold text-lg md:text-xl leading-snug tracking-[-0.01em] text-kl-ink',
    body: 'text-base leading-relaxed text-kl-ink/70',
    muted: 'text-sm text-kl-ink/55',
    rule: 'border-kl-ink/10',
    surface: 'bg-kl-paper',
    surfaceAlt: 'bg-white',
    card: 'bg-white border border-kl-ink/10 rounded-2xl',
    cardHover: 'transition-shadow hover:shadow-[0_12px_32px_rgba(20,20,20,0.08)]',
    chip: 'inline-flex items-center gap-1.5 rounded-full border border-kl-ink/10 bg-white px-4 py-2 font-grotesk text-sm font-medium text-kl-ink/80 transition-colors hover:border-kl-cobalt/50 hover:text-kl-cobalt',
    chipActive: 'inline-flex items-center gap-1.5 rounded-full border border-kl-cobalt bg-kl-cobalt px-4 py-2 font-grotesk text-sm font-semibold text-white',
    link: 'font-grotesk font-semibold text-kl-cobalt underline-offset-4 hover:underline',
    // Fokus: garis cobalt 2px (border 1px + ring dalam 1px, tanpa menggeser isi), tanpa ring tipis di luar
    input: 'w-full rounded-xl border border-kl-ink/15 bg-white px-4 py-3 text-base text-kl-ink placeholder:text-kl-ink/40 focus:border-kl-cobalt focus:outline-none focus:ring-1 focus:ring-inset focus:ring-kl-cobalt',
    label: 'mb-1.5 block font-grotesk text-sm font-semibold text-kl-ink/80',
    accentText: 'text-kl-cobalt',
    accentBg: 'bg-kl-cobalt text-white',
    inverse: 'bg-ls-cobalt text-white',
    radius: 'rounded-2xl',
    imgRadius: 'rounded-2xl',
}
