<template>
  <div>
    <!-- Hero penuh hanya di Ringkasan; tab lain memakai bar ringkas supaya isi langsung terlihat -->
    <CommunityHero v-if="isOverview" :community="community" @join="joinOpen = true" />
    <section v-else :class="theme === 'brc' ? 'bg-brc-cobalt text-white' : 'bg-kl-ink text-white'">
      <div class="flex flex-wrap items-center justify-between gap-4 py-5" :class="[ui.container]">
        <div class="flex min-w-0 items-center gap-4">
          <CommunityMark :id="community.id" :name="community.name" size="h-10 w-16 shrink-0 rounded ring-1 ring-white/20" />
          <div class="min-w-0">
            <nav class="flex items-center gap-1 text-xs text-white/70" aria-label="Breadcrumb">
              <NuxtLink :to="to('/communities')" class="hover:text-white">Komunitas</NuxtLink><Icon name="lucide:chevron-right" class="h-3 w-3" />
              <NuxtLink :to="hubPath()" class="hover:text-white">{{ community.shortName }}</NuxtLink>
            </nav>
            <p class="truncate" :class="[theme === 'brc' ? 'font-anton text-2xl uppercase' : 'font-grotesk text-2xl font-bold tracking-[-0.02em]']">{{ community.name }}</p>
          </div>
        </div>
        <span v-if="membership" class="inline-flex items-center gap-2 bg-white px-3 py-2 text-sm font-bold rounded-full font-grotesk" :class="[theme === 'brc' ? 'text-brc-cobalt' : 'text-grey-70']">
          <Icon name="lucide:badge-check" class="h-4 w-4" /> {{ membership.statusLabel }}
        </span>
      </div>
    </section>

    <!-- Navigasi lokal komunitas (5 tab), latar gradient tipis yang sama dengan hero beranda.
         Saat menempel di bawah header (halaman di-scroll), logo komunitas muncul di kiri tab Ringkasan → klik ke Ringkasan. -->
    <div ref="navSentinel" aria-hidden="true" />
    <nav
      ref="navBar"
      class="sticky top-[var(--kl-header)] z-30 bg-sirkel-ivory"
      :aria-label="`Navigasi ${community.name}`"
    >
      <div class="relative flex items-center gap-1 overflow-x-auto" :class="[ui.container]">
        <!-- Logo komunitas muncul saat navbar menempel. BRC: logo biru tanpa kotak; komunitas lain: tanda kotak.
             Garis tipis memisahkan logo dari tab Ringkasan (ikut muncul/hilang bersama logo). -->
        <NuxtLink
          :to="hubPath()"
          class="shrink-0 overflow-hidden transition-[width,opacity,margin] duration-300"
          :class="[navStuck ? `mr-2 opacity-100 ${community.theme === 'brc' ? 'w-[71px]' : 'w-14 rounded'}` : 'pointer-events-none -mr-1 w-0 opacity-0']"
          :aria-label="`Ringkasan ${community.name}`"
          :aria-hidden="navStuck ? undefined : 'true'"
          :tabindex="navStuck ? undefined : -1"
          @click="isOverview && scrollToTop()"
        >
          <img v-if="community.theme === 'brc'" :src="publicAsset('/img/communities/brc-logo-blue.png')" alt="" width="519" height="206" class="block h-7 w-auto max-w-none">
          <CommunityMark v-else :id="community.id" :name="community.name" size="h-9 w-14 rounded" />
        </NuxtLink>
        <span
          aria-hidden="true"
          class="h-6 shrink-0 bg-kl-ink/20 transition-[width,opacity,margin] duration-300"
          :class="[navStuck ? 'mr-2 w-px opacity-100' : '-mr-1 w-0 opacity-0']"
        />
        <NuxtLink
          v-for="s in sections"
          :key="s"
          :to="hubPath(sectionLabels[s].path)"
          :class="tabClass(s)"
          :aria-current="isActive(s) ? 'page' : undefined"
        >
          <Icon :name="sectionLabels[s].icon" class="h-4 w-4" />
          {{ sectionLabels[s].label }}
        </NuxtLink>
      </div>
    </nav>

    <div>
      <NuxtPage />
    </div>

    <CommunityRecirculation :community="community" />


    <CommunityJoinDialog :community="community" :open="joinOpen" @close="joinOpen = false" />
  </div>
</template>

<script setup lang="ts">
import type { CommunitySection } from '~/types/lifestyle'

const { community, hubPath } = useCommunityHub()
const { ui, to } = useConcept()
const route = useRoute()
const auth = useAuthStore()
const joinOpen = ref(false)
const theme = community.theme
const membership = computed(() => auth.membershipFor(community.id))
const isOverview = computed(() => isActive('overview'))
const sections = community.sections

useHead({ title: community.name })
provide('openJoin', () => { joinOpen.value = true })

// Kembali dari login/daftar dengan niat bergabung (?join=1): lanjutkan langsung ke form gabung
onMounted(() => {
  if (route.query.join) {
    joinOpen.value = auth.isSignedIn
    navigateTo({ query: {} }, { replace: true })
  }
})

function isActive(s: CommunitySection) {
  const base = hubPath()
  const p = sectionLabels[s].path
  if (p === '')
    return route.path === base || route.path === `${base}/`
  // Detail event komunitas (/communities/<slug>/events/<event>) termasuk tab Kegiatan
  return route.path.startsWith(base + p) || (s === 'activities' && route.path.startsWith(`${base}/events/`))
}

// Navbar dianggap menempel saat posisinya turun dari titik asalnya (penanda tepat di atas navbar)
const navSentinel = ref<HTMLElement | null>(null)
const navBar = ref<HTMLElement | null>(null)
const { top: sentinelTop, update: updateSentinel } = useElementBounding(navSentinel)
const { top: navTop, update: updateNav } = useElementBounding(navBar)
const navStuck = computed(() => navTop.value - sentinelTop.value > 1)
// Ganti tab mengubah tinggi isi di atas navbar (hero ↔ bar ringkas) tanpa event scroll: ukur ulang setelah halaman tampil
const stopPageFinish = useNuxtApp().hook('page:finish', () => {
  updateSentinel()
  updateNav()
})
onBeforeUnmount(stopPageFinish)
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function tabClass(s: CommunitySection) {
  const active = isActive(s)
  return ['my-2.5 flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 font-grotesk text-sm font-medium transition-colors',
    active ? (theme === 'brc' ? 'bg-brc-cobalt text-white' : 'bg-kl-ink text-kl-paper') : 'hover:bg-kl-ink/10']
}
</script>
