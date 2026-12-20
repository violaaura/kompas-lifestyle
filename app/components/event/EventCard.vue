<template>
  <!--
    Baris event (strip): tanggal besar → foto persegi 1:1 → info → aksi.
    Semua baris memakai bentuk foto yang sama (persegi bersudut lembut), tidak lagi lingkaran/potret.
    Hierarki: judul paling kuat; status & jenis kecil di atas; penyelenggara + lokasi di bawah.
  -->
  <NuxtLink
    v-if="layout === 'row'"
    :to="eventHref(event)" :target="eventTarget(event)"
    class="group grid grid-cols-[48px_56px_minmax(0,1fr)] items-center gap-4 py-4 sm:grid-cols-[64px_72px_minmax(0,1fr)_auto] sm:gap-5 border-b border-kl-ink/10 last:border-b-0" 
  >
    <div class="leading-none text-kl-ink">
      <template v-if="event.dateTba">
        <p class="font-grotesk text-sm font-bold uppercase">TBA</p>
      </template>
      <template v-else>
        <p class="font-grotesk text-[11px] font-semibold uppercase text-kl-ink/50">{{ weekdayShort }}</p>
        <p class="mt-1 font-grotesk text-[32px] font-bold tracking-[-0.04em] sm:text-[40px] font-extrabold text-ls-cobalt">{{ d.day }}</p>
        <p class="mt-1 font-grotesk text-xs font-semibold uppercase text-kl-cobalt">{{ d.month }}</p>
      </template>
    </div>
    <div class="aspect-square overflow-hidden rounded-lg bg-grey-10">
      <BasePhoto :photo="event.cover" :width="144" :height="144" img-class="transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div class="min-w-0">
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <BaseTag :tone="statusTone[event.status]">{{ statusLabel[event.status] }}</BaseTag>
        <span class="font-grotesk text-xs font-medium text-kl-ink/55">{{ event.kind }}</span>
      </div>
      <p class="mt-1.5 line-clamp-2 font-grotesk text-lg font-semibold leading-snug tracking-[-0.02em] group-hover:text-kl-cobalt sm:text-xl">{{ event.title }}</p>
      <p class="mt-1 flex min-w-0 items-center gap-1.5 text-sm text-kl-ink/60">
        <span class="shrink-0 font-semibold font-grotesk text-kl-ink/80">{{ organizer }}</span>
        <span aria-hidden="true">·</span>
        <span class="truncate">{{ event.location }}, {{ event.city }}</span>
      </p>
    </div>
    <span class="hidden items-center gap-1 text-sm sm:inline-flex font-grotesk font-semibold">
      Detail <Icon name="lucide:arrow-right" class="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </span>
  </NuxtLink>

  <!-- Sorotan: foto + detail + aksi RSVP (dashboard, sorotan) -->
  <div v-else-if="layout === 'feature'" class="grid min-w-0 gap-5 md:grid-cols-5">
    <NuxtLink :to="eventHref(event)" :target="eventTarget(event)" class="group relative aspect-[4/3] overflow-hidden md:col-span-2 rounded-xl">
      <BasePhoto :photo="event.cover" :width="480" :height="360" img-class="transition-transform duration-500 group-hover:scale-105" />
      <span class="absolute left-3 top-3"><BaseTag tone="inverse">{{ organizer }}</BaseTag></span>
    </NuxtLink>
    <div class="flex min-w-0 flex-col md:col-span-3">
      <div class="flex flex-wrap items-center gap-2">
        <BaseTag :tone="statusTone[event.status]">{{ statusLabel[event.status] }}</BaseTag>
        <span :class="ui.muted">{{ event.kind }}</span>
      </div>
      <NuxtLink :to="eventHref(event)" :target="eventTarget(event)" class="mt-2 hover:underline underline-offset-4" :class="[ui.h3]">{{ event.title }}</NuxtLink>
      <ul class="mt-2 space-y-1" :class="[ui.muted]">
        <li class="flex items-center gap-1.5"><Icon name="lucide:calendar" class="h-4 w-4 shrink-0" />{{ formatDate(event.startsAt, 'EEEE, d MMMM') }}<template v-if="event.timeLabel.split(', ')[1]"> · {{ event.timeLabel.split(', ')[1] }}</template></li>
        <li class="flex items-center gap-1.5"><Icon name="lucide:map-pin" class="h-4 w-4 shrink-0" />{{ event.location }}, {{ event.city }}</li>
      </ul>
      <p class="mt-3 line-clamp-2 text-[15px]" :class="[ui.body]">{{ event.summary }}</p>
      <div class="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <BaseTag v-if="auth.registrationFor(event.id)" tone="success" icon="lucide:check">Kamu terdaftar</BaseTag>
        <BaseAction v-else-if="event.status !== 'past'" @click="emit('rsvp', event)">{{ event.registration.label }}</BaseAction>
        <BaseAction :href="eventUrl(event) ?? ''" :to="eventUrl(event) ? '' : eventHref(event)" variant="secondary">Detail</BaseAction>
        <slot name="after" />
      </div>
    </div>
  </div>

  <!-- Tile: kartu event ala KV — tanggal besar cobalt; event terdekat blok cobalt; arsip ringkas (foto lanskap, tanpa label status) -->
  <NuxtLink
    v-else
    :to="eventHref(event)" :target="eventTarget(event)"
    class="group/ev flex h-full min-w-0 flex-col rounded-2xl p-3 transition-colors duration-300" :class="[upcoming ? 'bg-ls-cobalt text-white' : 'bg-ls-sand/70 text-ls-ink hover:bg-ls-sand']"
  >
    <div class="relative aspect-[4/3] overflow-hidden rounded-xl bg-ls-ink">
      <BasePhoto :photo="event.cover" :width="480" :height="360" img-class="h-full w-full transition-transform duration-500 group-hover/ev:scale-[1.04]" />
      <span v-if="!isPast" class="absolute left-3 top-3 rounded-full bg-ls-lime px-2.5 py-0.5 font-grotesk text-xs font-semibold text-ls-ink">{{ statusLabel[event.status] }}</span>
      <span v-else-if="pastBadge" class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 font-grotesk text-xs font-semibold text-ls-ink">{{ pastBadge }}</span>
    </div>
    <div class="flex flex-1 flex-col px-2 pb-2 pt-4">
      <p class="flex items-baseline gap-1.5 font-grotesk font-extrabold tracking-[-0.05em]" :class="[upcoming ? 'text-ls-lime' : 'text-ls-cobalt']">
        <template v-if="event.dateTba"><span class="text-[32px] leading-[0.9]">TBA</span></template>
        <template v-else><span class="text-[40px] leading-[0.85]">{{ d.day }}</span><span class="text-sm tracking-[-0.01em]">{{ formatDate(event.startsAt, 'MMM yyyy') }}</span></template>
      </p>
      <p class="mt-3 line-clamp-2 font-grotesk text-lg font-bold leading-tight tracking-[-0.03em]">{{ event.title }}</p>
      <p class="mt-auto flex items-center justify-between gap-2 pt-2 text-sm" :class="[upcoming ? 'text-white/80' : 'text-ls-ink/60']">
        <span class="truncate">{{ event.city }}</span>
        <Icon name="lucide:arrow-up-right" class="h-4 w-4 shrink-0 transition-transform group-hover/ev:-translate-y-0.5 group-hover/ev:translate-x-0.5" aria-hidden="true" />
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { EventItem } from '~/types/lifestyle'

interface Props {
  event: EventItem
  layout?: 'row' | 'tile' | 'feature'
  /** Tile: label di foto untuk event yang sudah lewat (mis. "Selesai"); kosong = tanpa label */
  pastBadge?: string
}
const props = withDefaults(defineProps<Props>(), { layout: 'tile', pastBadge: '' })
const emit = defineEmits<{ rsvp: [event: EventItem] }>()
const auth = useAuthStore()
const { ui } = useConcept()
const { communityById, upcomingEvents, eventUrl, eventHref, eventTarget } = useCatalog()
const d = computed(() => dateParts(props.event.startsAt))
// KV: hanya event terdekat yang bertanggal yang diberi blok cobalt; sisanya kartu netral
const upcoming = computed(() => props.event.id === upcomingEvents.find(e => !e.dateTba)?.id)
const isPast = computed(() => props.event.status === 'past')
const weekdayShort = computed(() => formatDate(props.event.startsAt, 'EEE'))
const organizer = computed(() => communityById(props.event.communityId)?.shortName ?? props.event.organizer)
</script>
