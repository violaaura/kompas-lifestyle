<template>
  <NuxtLink
    :to="to(`/communities/${community?.slug}/activities/${program.slug}`)"
    class="group flex h-full min-w-0 flex-col rounded-2xl border border-kl-ink/10 bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(20,20,20,0.08)]" 
  >
    <div class="relative aspect-[3/2] overflow-hidden border-b border-kl-ink/10">
      <BasePhoto :photo="program.cover" :width="480" :height="320" img-class="transition-transform duration-500 group-hover:scale-[1.04]" />
      <span class="absolute left-3 top-3"><BaseTag tone="inverse">{{ program.categoryLabel }}</BaseTag></span>
    </div>
    <div class="flex flex-1 flex-col p-4 md:p-5">
      <p :class="ui.h3">{{ program.title }}</p>
      <p class="mt-1 flex items-center gap-1" :class="[ui.muted]"><Icon name="lucide:repeat" class="h-3.5 w-3.5" />{{ program.cadence }}</p>
      <p class="mt-2 text-sm" :class="[ui.body]">{{ program.summary }}</p>
      <div class="mt-auto flex items-center justify-between pt-4 text-sm border-t border-kl-ink/20">
        <span :class="ui.muted">{{ upcomingCount ? `${upcomingCount} jadwal mendatang` : 'Belum ada jadwal' }}</span>
        <Icon name="lucide:arrow-right" class="h-4 w-4 transition-transform group-hover:translate-x-1" :class="[ui.accentText]" />
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Program } from '~/types/lifestyle'

interface Props {
  program: Program
}
const props = defineProps<Props>()
const { ui, to } = useConcept()
const { communityById, upcomingEvents } = useCatalog()
const community = computed(() => communityById(props.program.communityId))
const upcomingCount = computed(() => upcomingEvents.filter(e => e.programId === props.program.id).length)
</script>
