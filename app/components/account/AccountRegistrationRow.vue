<template>
  <li v-if="event" class="flex flex-col gap-3 p-4 sm:flex-row sm:items-center border-b border-kl-ink/20 last:border-0">
    <div class="w-14 shrink-0 text-center" :class="[ui.accentText]">
      <p class="text-2xl font-bold leading-none">{{ dateParts(event.startsAt).day }}</p>
      <p class="text-[11px] font-bold uppercase">{{ dateParts(event.startsAt).month }}</p>
    </div>
    <div class="min-w-0 flex-1">
      <NuxtLink :to="eventHref(event)" :target="eventTarget(event)" class="font-bold hover:underline">{{ event.title }}</NuxtLink>
      <p class="truncate" :class="[ui.muted]">{{ community?.shortName ?? event.organizer }} · {{ event.timeLabel }} · {{ event.location }}</p>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <BaseTag :tone="tone">{{ label }}</BaseTag>
      <span class="text-xs" :class="[ui.muted]">via {{ registration.via }}</span>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { EventRegistration } from '~/types/lifestyle'

interface Props {
  registration: EventRegistration
}
const props = defineProps<Props>()
const { ui } = useConcept()
const { eventById, communityById, eventHref, eventTarget } = useCatalog()
const event = computed(() => eventById(props.registration.eventId))
const community = computed(() => communityById(event.value?.communityId ?? null))
const label = computed(() => ({
  registered: event.value?.registration.mode !== 'curated' ? 'Terdaftar' : props.registration.via === 'Kuota member' ? 'Menunggu konfirmasi slot' : 'Menunggu kurasi',
  confirmed: 'Terkonfirmasi',
  waitlist: 'Waitlist',
  cancelled: 'Dibatalkan',
}[props.registration.state]))
const tone = computed(() => ({ registered: 'warning', confirmed: 'success', waitlist: 'neutral', cancelled: 'muted' } as const)[props.registration.state])
</script>
