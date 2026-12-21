<template>
  <!-- Baris ringkas: dipakai di dashboard, laci menu, dan panel -->
  <div v-if="layout === 'row'" class="group flex min-w-0 items-center gap-3 py-3 transition-colors border-b border-kl-ink/10 last:border-b-0">
    <NuxtLink :to="to(`/communities/${community.slug}`)" class="flex min-w-0 flex-1 items-center gap-3">
      <CommunityMark :id="community.id" :name="community.name" size="h-12 w-[76px] shrink-0 rounded-lg transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span class="min-w-0">
        <span class="block font-bold leading-snug line-clamp-1 font-grotesk font-semibold group-hover:text-kl-cobalt">{{ community.name }}</span>
        <span class="block truncate text-xs" :class="[ui.muted]">{{ nextEvent ? `Berikutnya: ${nextEvent.title}` : community.categoryLabel }}</span>
      </span>
    </NuxtLink>
    <BaseTag v-if="membership" tone="success" icon="lucide:check">{{ membership.statusLabel }}</BaseTag>
    <!-- Tombol bulat ringkas supaya nama komunitas tidak terpotong di panel sempit -->
    <button v-else type="button" class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-kl-ink text-white transition-colors hover:bg-kl-cobalt" :aria-label="`Gabung ${community.name}`" :title="`Gabung ${community.name}`" @click="emit('join', community.id)">
      <Icon name="lucide:plus" class="h-4 w-4" />
    </button>
  </div>

  <!-- Sorotan (beranda MVP, satu komunitas): logo persegi 76px + nama + ringkasan 2 baris -->
  <div v-else-if="layout === 'spotlight'" class="group flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:gap-3">
    <NuxtLink :to="to(`/communities/${community.slug}`)" class="flex min-w-0 flex-1 items-center gap-3">
      <CommunityMark :id="community.id" :name="community.name" size="h-[76px] w-[76px] shrink-0 rounded-2xl transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span class="min-w-0">
        <span class="block font-grotesk text-xl font-bold leading-[22px] text-kl-ink transition-colors group-hover:text-kl-cobalt">{{ community.name }}</span>
        <span class="mt-1 line-clamp-3 max-w-md text-base leading-[1.4] tracking-[-0.2px] text-kl-ink">{{ lead }}</span>
      </span>
    </NuxtLink>
    <!-- CTA Figma "Selengkapnya": garis cobalt 1px, tinggi 48px. HP: selebar kartu (mengikuti padding kartu) -->
    <NuxtLink :to="to(`/communities/${community.slug}`)" class="group/cta inline-flex h-12 shrink-0 items-center justify-center gap-2 self-stretch rounded-full border border-ls-cobalt px-7 font-grotesk text-base font-semibold text-ls-cobalt transition-colors hover:bg-ls-cobalt/5 sm:self-auto" :aria-label="`Selengkapnya tentang ${community.name}`">
      {{ ctaLabel || 'Selengkapnya' }} <Icon name="lucide:arrow-right" class="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
    </NuxtLink>
  </div>

  <article
    v-else
    class="group flex h-full min-w-0 flex-col rounded-2xl border border-kl-ink/10 bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(20,20,20,0.08)]" :class="[
      soon ? 'opacity-90' : '',
    ]"
  >
    <component :is="soon ? 'div' : NuxtLinkComp" v-bind="soon ? {} : { to: to(`/communities/${community.slug}`) }" class="relative block aspect-[16/10] overflow-hidden">
      <CommunityMark :id="community.id" :name="community.name" :size="['absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]', soon ? 'opacity-60 grayscale-[.6]' : ''].join(' ')" />
      <div class="absolute left-3 top-3 flex gap-1.5">
        <BaseTag :tone="soon ? 'muted' : 'inverse'">{{ soon ? 'Segera hadir' : community.categoryLabel }}</BaseTag>
        <BaseTag v-if="membership" tone="success" icon="lucide:check">{{ membership.statusLabel }}</BaseTag>
      </div>
    </component>
    <div class="flex flex-1 flex-col p-5 border-t border-kl-ink/10">
      <p v-if="soon" :class="ui.kicker">{{ community.categoryLabel }}</p>
      <h3 :class="[ui.h3, soon ? '' : 'mt-0']">{{ community.name }}</h3>
      <p v-if="community.tagline && !soon" class="mt-0.5 italic" :class="[ui.muted]">{{ community.tagline }}</p>
      <p class="mt-2 text-sm" :class="[ui.body]">{{ community.summary }}</p>

      <div v-if="!soon && nextEvent" class="mt-4 flex items-center gap-3 text-sm border-t border-kl-ink/20 pt-3">
        <Icon name="lucide:calendar-days" class="h-4 w-4 shrink-0" :class="[ui.accentText]" />
        <span class="min-w-0 truncate"><span :class="ui.muted">Berikutnya:</span> {{ nextEvent.title }}</span>
      </div>
      <div v-if="!soon && programs.length" class="mt-3 flex flex-wrap gap-1.5">
        <BaseTag v-for="p in programs" :key="p.id" tone="neutral">{{ p.title }}</BaseTag>
      </div>

      <div class="mt-auto flex flex-wrap gap-2 pt-5">
        <template v-if="soon">
          <BaseAction variant="ghost" size="sm" icon="lucide:bell" @click="notify">Kabari saya</BaseAction>
        </template>
        <template v-else>
          <BaseAction :to="to(`/communities/${community.slug}`)" size="sm" icon="lucide:arrow-right">Jelajahi</BaseAction>
          <BaseAction v-if="!membership" variant="secondary" size="sm" @click="emit('join', community.id)">Gabung</BaseAction>
        </template>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Community } from '~/types/lifestyle'

interface Props {
  community: Community
  layout?: 'card' | 'row' | 'spotlight'
  /** Ringkasan pengganti (dari homepage.json) */
  description?: string
  ctaLabel?: string
}
const props = withDefaults(defineProps<Props>(), { layout: 'card' })
const emit = defineEmits<{ join: [id: string] }>()
const NuxtLinkComp = resolveComponent('NuxtLink')
const { ui, to } = useConcept()
const auth = useAuthStore()
const { show } = useToast()
const { upcomingEvents, programs: allPrograms } = useCatalog()

const soon = computed(() => props.community.status === 'coming-soon')
const membership = computed(() => auth.membershipFor(props.community.id))
const nextEvent = computed(() => upcomingEvents.find(e => e.communityId === props.community.id) ?? null)
const programs = computed(() => allPrograms.filter(p => p.communityId === props.community.id && p.popular).slice(0, 3))
// Sorotan: teaser bila ada, selain itu kalimat pertama deskripsi
const lead = computed(() => props.description || props.community.teaser || (props.community.description || props.community.summary).split(/(?<=\.)\s+/)[0])

function notify() {
  show(`Oke! Kami kabari saat ${props.community.name} dibuka.`, 'info')
}
</script>
