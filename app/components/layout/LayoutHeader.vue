<template>
  <!-- Header SIRKEL: logo, navigasi kanal & akun dalam satu baris -->
  <header ref="headerEl" class="sticky top-0 z-40 bg-sirkel-ivory font-ptsans">
    <nav class="border-b border-kl-ink/10 bg-sirkel-ivory" aria-label="Navigasi SIRKEL">
      <div class="mx-auto flex max-w-[1440px] items-center px-6 md:px-8 xl:px-20 [scrollbar-width:none] flex-wrap gap-x-6 pt-2 md:h-14 md:flex-nowrap md:pt-0">
        <!-- Wordmark SIRKEL (SIRKEL Branding Deck) -->
        <NuxtLink :to="to()" class="shrink-0" aria-label="SIRKEL — beranda"><LifestyleLogo /></NuxtLink>
        <ul class="flex items-stretch gap-1 -mx-6 order-last md:self-stretch w-[calc(100%+3rem)] overflow-x-auto px-3 [scrollbar-width:none] md:order-none md:mx-0 md:w-auto md:px-0">
          <li v-for="l in links.slice(1)" :key="l.path" class="shrink-0">
            <NuxtLink :to="to(l.href)" :class="subnavClass(l.path)">{{ l.label }}</NuxtLink>
          </li>
        </ul>
        <div class="ml-auto flex shrink-0 items-center gap-2 pl-2">
          <NuxtLink v-if="auth.isSignedIn" :to="to('/account')" class="grid h-9 w-9 place-items-center rounded-full bg-ls-cobalt font-grotesk text-xs font-bold text-white" aria-label="Akun saya">{{ initials }}</NuxtLink>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const { to } = useConcept()
const { activeCommunities } = useCatalog()
const auth = useAuthStore()
const route = useRoute()
// Tinggi header (nav membungkus di mobile) → elemen sticky di bawahnya ikut tinggi sebenarnya
const headerEl = ref<HTMLElement | null>(null)
useResizeObserver(headerEl, (entries) => {
  document.documentElement.style.setProperty('--kl-header', `${Math.round(entries[0]!.contentRect.height)}px`)
})
onUnmounted(() => document.documentElement.style.removeProperty('--kl-header'))

const fullLinks = [
  { label: 'Beranda', path: '' },
  { label: 'Komunitas', path: '/communities' },
  { label: 'Event', path: '/events' },
  { label: 'Merchandise', path: '/merch' },
  { label: 'Partnership', path: '/partnership' },
]
// Komunitas: bila baru ada satu komunitas aktif (BRC), menu langsung ke halamannya; lebih dari satu → direktori
const soloCommunity = activeCommunities.length === 1 ? activeCommunities[0]! : null
const links = fullLinks.map(l => ({ ...l, href: l.path === '/communities' && soloCommunity ? `/communities/${soloCommunity.slug}` : l.path }))

const initials = computed(() => (auth.user?.name ?? 'SK').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())

function isActive(path: string) {
  const full = to(path)
  return path === '' ? route.path === full || route.path === `${full}/` : route.path.startsWith(full)
}
// Menu berbentuk tab: yang aktif diberi garis tebal di bawah (setinggi baris header di desktop)
function subnavClass(path: string) {
  const active = isActive(path)
  return ['flex h-11 items-center border-b-[3px] px-3 font-grotesk text-sm font-semibold transition-colors md:h-full', active ? 'border-ls-cobalt text-kl-ink' : 'border-transparent text-kl-ink/70 hover:text-kl-ink']
}
</script>
