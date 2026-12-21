<template>
  <!-- Footer umum SIRKEL -->
  <footer class="bg-ls-ink font-grotesk text-white">
    <!-- Strip tiga warna identitas (deck slide 18): cobalt · vermilion · yellow -->
    <div class="grid h-2 grid-cols-3" aria-hidden="true"><span class="bg-sirkel-cobalt" /><span class="bg-sirkel-vermilion" /><span class="bg-sirkel-yellow" /></div>
    <div class="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 pb-24 pt-14 md:px-8 lg:pb-12 xl:px-20">
      <div class="flex flex-col gap-10 md:flex-row md:justify-between">
        <div class="max-w-sm">
          <LifestyleLogo variant="dark" size="lg" byline />
          <p class="mt-5 text-[15px] leading-relaxed text-white/70">Platform Harian Kompas yang menghubungkan individu melalui minat, aktivitas, dan pengalaman bersama.</p>
        </div>
        <div class="grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-3">
          <div v-for="col in lsColumns" :key="col.title" class="flex flex-col gap-3 text-[15px]">
            <p class="text-sm font-bold">{{ col.title }}</p>
            <template v-for="l in col.links" :key="l.label">
              <a v-if="l.external" :href="l.to" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-white/75 hover:text-white">{{ l.label }}<Icon name="lucide:arrow-up-right" class="h-3.5 w-3.5" aria-hidden="true" /></a>
              <NuxtLink v-else :to="l.to" class="text-white/75 hover:text-white">{{ l.label }}</NuxtLink>
            </template>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/60 md:flex-row md:justify-between">
        <span>© 2026 SIRKEL by Harian Kompas · PT Kompas Media Nusantara</span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { to } = useConcept()
const { communitiesPath } = useCatalog()

interface FooterLink { label: string, to: string, external?: boolean }
const lsColumns: { title: string, links: FooterLink[] }[] = [
  { title: 'Jelajahi', links: [
    { label: 'Event', to: to('/events') },
    { label: 'Merchandise', to: to('/merch') },
    { label: 'Komunitas', to: to(communitiesPath) },
  ] },
  { title: 'Info', links: [
    { label: 'Partnership', to: to('/partnership') },
  ] },
  { title: 'Kompas', links: [
    { label: 'Gerai Kompas', to: 'https://gerai.kompas.id/', external: true },
    { label: 'Kompas.id', to: 'https://www.kompas.id/', external: true },
  ] },
]
</script>
