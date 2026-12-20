# Conventions

---

## File Naming

| Type | Convention | Example |
|------|-----------|---------|
| Vue component | PascalCase | `BaseButton.vue`, `ArticleHeader.vue` |
| Composable | camelCase with `use` prefix | `useArticle.ts`, `useAuth.ts` |
| Pinia store | camelCase with `use` + `Store` suffix | `useArticleStore.ts` |
| Utility | camelCase | `formatDate.ts`, `truncateText.ts` |
| Type/Interface | PascalCase | `Article.ts`, `User.ts` |
| Nuxt page | kebab-case (Nuxt convention) | `article-[slug].vue`, `index.vue` |

---

## Component Rules

- Always use `<script setup lang="ts">` — no Options API, no `defineComponent`
- Props: use `defineProps<Interface>()` with a TypeScript interface — no runtime-only validation
- Emits: use `defineEmits<{ eventName: [payload: Type] }>()` typed form
- Model: use `defineModel<Type>()` for two-way binding instead of manual `modelValue` prop + emit
- Auto-import is active in Nuxt — never manually import `ref`, `computed`, `watch`, `useRoute`, `useFetch`, or any component

```ts
// ✅ Correct
interface Props {
  title: string
  count?: number
}
const props = defineProps<Props>()
const emit = defineEmits<{ submit: [value: string] }>()

// ❌ Wrong
const props = defineProps({
  title: String,
  count: { type: Number, default: 0 }
})
```

---

## TypeScript Rules

- No `any` — use `unknown` and narrow, or define an interface
- Prefer `interface` over `type` for object shapes
- Use `type` for unions, intersections, and primitives
- All API response shapes must have a typed interface in `types/`
- Use `as const` for literal arrays and objects used as config

```ts
// ✅ Correct
interface Article {
  id: string
  title: string
  publishedAt: string
}

type ArticleStatus = 'draft' | 'published' | 'archived'

// ❌ Wrong
type Article = {
  id: any
  title: string
}
```

---

## CSS Rules

- Tailwind utility classes only — no custom `<style>` blocks in components
- Exception: `<style>` is allowed only for third-party library overrides (e.g. Swiper pagination dots)
- Do NOT use `kul-` prefixed classes — those are internal to K-components
- Use `class` binding for conditional classes, not inline `:style`
- Colors come from `@kompasid/colors` preset — scale is **10–70**, not Tailwind's default 100–900. Use `text-grey-50`, `bg-red-40`, not `text-grey-500`, `bg-red-400`. See `vibes-setup/colors.md` for the full palette and setup.

```vue
<!-- ✅ Correct -->
<div :class="['flex items-center', isActive ? 'text-brand-1' : 'text-grey-50']">

<!-- ❌ Wrong — kul- prefix is internal to kompas-ui-library -->
<div class="kul-flex kul-items-center">

<!-- ❌ Wrong — avoid inline style for layout -->
<div :style="{ display: 'flex', color: isActive ? '#0055b3' : '#666' }">
```

---

## Composable Rules

- Always prefix with `use` — `useArticle`, `useScroll`, `usePaywall`
- Return a flat object of refs and functions — do not return a nested object
- Keep composables in `composables/` — one file per concern
- Composables that wrap vueUse utilities should re-export only what the component needs

```ts
// app/composables/useCounter.ts  ✅ Correct
export function useCounter(initial = 0) {
  const count = ref(initial)
  const increment = () => count.value++
  const reset = () => { count.value = initial }
  return { count, increment, reset }
}

// ❌ Wrong — nested return
export function useCounter() {
  return {
    state: { count: ref(0) },
    actions: { increment: () => {} }
  }
}
```

---

## Store Rules

- One Pinia store per feature domain — `useArticleStore`, `useAuthStore`, `usePaywallStore`
- Use `defineStore` with the Composition API style (not Options style)
- Store ID must match the file name: `useArticleStore` → `'article'`
- Keep API calls inside the store — do not call `$fetch` from components

```ts
// app/stores/useArticleStore.ts  ✅ Correct
export const useArticleStore = defineStore('article', () => {
  const articles = ref<Article[]>([])
  const isLoading = ref(false)

  async function fetchArticles() {
    isLoading.value = true
    articles.value = await $fetch<Article[]>('/api/articles')
    isLoading.value = false
  }

  return { articles, isLoading, fetchArticles }
})
```

---

## Folder Placement

| What | Where |
|------|-------|
| Atoms | `app/components/base/` |
| Molecules & Organisms | `app/components/[feature-name]/` |
| Templates | `app/components/template/` |
| Shared types | `app/types/[domain].ts` |
| Page-specific types | co-locate in `app/pages/` or `app/components/[feature]/` |
| One-off utilities | `app/utils/[name].ts` |
| Third-party plugins | `app/plugins/[name].ts` |

## Tentang project

- **Tujuan:** web SIRKEL by Harian Kompas (platform komunitas; tahap awal BRC + event Kompas). KV & logo mengikuti SIRKEL Branding Deck: wordmark `components/lifestyle/Logo.vue`, palet `sirkel.*` di `tailwind.config.ts` (Ivory #F6F4EB, Black #141414, Cobalt #223AD5, Vermilion #FF4123, Yellow #F5C200). Komunitas tetap memakai identitasnya sendiri (mis. BRC).
- **Pengguna:** calon member Gen Z/milenial Indonesia (B2C), calon partner brand (B2B), dan stakeholder internal Kompas.
- **Fitur:** hub komunitas BRC (Ringkasan, Kegiatan, Keanggotaan + Digital Passport: 3 Monthly Run terverifikasi → Active Member → jersey, Panduan), event Kompas (tautan eksternal; BRC Monthly Run ke halaman detail internal), merch yang mengarah ke Gerai Kompas, partnership B2B dengan form inquiry, area akun (satu akun untuk banyak komunitas).
- **Status user:** Tamu, Login, Member — diganti lewat kontrol pratinjau di kiri bawah (`components/layout/LayoutPreviewControl.vue`, `stores/useAuthStore.ts`). Kontrol ini bukan bagian produk.
- **Aturan konten:** jangan mengarang aturan BRC di luar BRC Passport & Member Hub, jangan menjanjikan slot Borobudur Marathon. Komunitas hanya dibuat internal oleh Kompas (tidak ada CTA "ajukan komunitas"). Tidak ada kata "demo/prototipe" yang tampil di UI. Font hanya Google Fonts.
- **Nada:** UI berbahasa Indonesia; ramah, segar, percakapan, sedikit nuansa Gen Z. Halaman partnership lebih rapi tapi tetap mudah didekati.
- **Data:** semua konten ada di file JSON `public/sirkel/` (struktur di `app/types/sirkel.ts`, dimuat `stores/useSirkelStore.ts`) dan diakses lewat `composables/useCatalog.ts`. `app/data/` hanya berisi data statis non-JSON (merch Gerai Kompas, kategori minat, akun contoh).
- **Versi opsi:** skenario Lengkap (banyak komunitas contoh, bacaan, cerita, kalender) dan bagian yang dulu disembunyikan ada di repo `violaaura/kompas-lifestyle-opsi` (kode di branch `sumber`, pratinjau https://violaaura.github.io/kompas-lifestyle-opsi/sirkel-lengkap/) — bukan untuk developer.
