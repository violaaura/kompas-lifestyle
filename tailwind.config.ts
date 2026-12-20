import type { Config } from 'tailwindcss'
import colors from '@kompasid/colors'

export default {
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/composables/**/*.ts',
    './app/utils/**/*.ts',
    './app/data/**/*.ts',
    './nuxt.config.{js,ts}',
    './app/app.vue',
  ],
  presets: [colors],
  safelist: [
    { pattern: /(text|bg|ring)-(white|black)(\/[1-9]?0?[05])?/ },
    { pattern: /(text|bg|ring)-brand-([12])(\/[1-9]?0?[05])?/ },
    {
      pattern:
        /(text|bg|ring)-(blue|grey|green|orange|red|yellow)-(10|20|30|40|50|60|70)(\/[1-9]?0?[05])?/,
    },
  ],
  theme: {
    extend: {
      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        // KV SIRKEL by Harian Kompas — palet dari SIRKEL Branding Deck (slide 15–16):
        // Ivory bidang dasar · Black wordmark & teks · Cobalt (signature) & Vermilion (energy) warna identitas · Yellow aksen penghubung ke Kompas
        sirkel: {
          ivory: '#F6F4EB',
          black: '#141414',
          cobalt: '#223AD5',
          vermilion: '#FF4123',
          yellow: '#F5C200',
        },
        // Token lama dipetakan ke palet SIRKEL supaya kelas yang ada tetap jalan
        kl: {
          ink: '#141414',
          paper: '#F6F4EB',
          // Bidang sekunder: ivory sedikit lebih gelap
          sand: '#ECE9DD',
          cobalt: '#223AD5',
          tint: '#ECE9DD',
        },
        ls: {
          ink: '#141414',
          paper: '#F6F4EB',
          sand: '#ECE9DD',
          cobalt: '#223AD5',
          peri: '#8C95FF',
          // Aksen energy = Vermilion (nama token lama dipertahankan)
          lime: '#FF4123',
          sunset: '#FF4123',
          dot: '#FF4123',
          yellow: '#F5C200',
          pink: '#FF8FB5',
          muted: '#5E5C59',
          mist: '#B9BEFF',
        },
        // Identitas After Hours Club
        // Identitas BRC — diambil dari BRC Membership Passport (PDF)
        brc: {
          cobalt: '#1C12AE',
          paper: '#D9D3C7',
          ink: '#0A0A0C',
        },
      },
      fontFamily: {
        // Satu keluarga font di seluruh situs: Plus Jakarta Sans (Google Fonts, didesain Tokotype, Jakarta).
        // Alias lama dipertahankan supaya kelas yang sudah ada tetap jalan.
        grotesk: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        dmsans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        anton: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        spacemono: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1280px',
      },
      keyframes: {
        rise: { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        stamp: { '0%': { opacity: '0', transform: 'scale(1.6) rotate(-14deg)' }, '100%': { opacity: '1', transform: 'scale(1) rotate(-8deg)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        drift: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.06)' } },
        fill: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
        blink: { '0%,86%,100%': { opacity: '1' }, '90%': { opacity: '0.15' }, '94%': { opacity: '1' }, '97%': { opacity: '0.3' } },
        hop: { '0%,100%': { transform: 'translateY(0)' }, '40%': { transform: 'translateY(-35%)' }, '70%': { transform: 'translateY(4%)' } },
        wave: { '0%,100%': { transform: 'rotate(0)' }, '20%,60%': { transform: 'rotate(14deg)' }, '40%,80%': { transform: 'rotate(-8deg)' } },
      },
      animation: {
        rise: 'rise .5s ease-out both',
        stamp: 'stamp .35s cubic-bezier(.2,.9,.3,1.2) both',
        marquee: 'marquee 40s linear infinite',
        drift: 'drift 24s ease-in-out infinite alternate',
        fill: 'fill linear both',
        blink: 'blink 4.5s ease-in-out infinite',
        hop: 'hop .7s cubic-bezier(.3,.7,.4,1) infinite',
      },
    },
  },
} satisfies Config
