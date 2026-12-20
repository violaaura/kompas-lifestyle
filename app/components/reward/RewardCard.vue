<template>
  <article
    class="relative flex h-full flex-col p-5 rounded-2xl" :class="[
      unlocked ? 'bg-kl-tint' : 'bg-kl-ink/[0.04]',
    ]"
  >
    <div class="flex items-start justify-between gap-3">
      <span
        class="grid h-11 w-11 shrink-0 place-items-center rounded-full" :class="[
          unlocked ? 'bg-kl-cobalt text-white' : 'bg-white text-kl-ink/40',
        ]"
      >
        <Icon :name="unlocked ? kindIcon : 'lucide:lock'" class="h-5 w-5" />
      </span>
      <BaseTag :tone="reward.confirmed ? 'brand' : 'muted'">{{ reward.confirmed ? 'Dari BRC Passport' : 'Konsep prototipe' }}</BaseTag>
    </div>
    <p class="mt-1 font-grotesk text-xl font-semibold tracking-[-0.02em]">{{ reward.title }}</p>
    <p class="mt-1.5 text-sm text-kl-ink/70">{{ reward.body }}</p>

    <div class="mt-auto pt-4">
      <template v-if="reward.threshold && progress !== null">
        <div class="flex justify-between text-xs">
          <span class="font-grotesk">{{ reward.requirement }}</span>
          <span class="font-grotesk font-bold">{{ Math.min(progress, reward.threshold) }}/{{ reward.threshold }}</span>
        </div>
        <div class="mt-1.5 h-1.5 overflow-hidden bg-kl-ink/15">
          <div class="h-full transition-all duration-700 bg-kl-cobalt" :style="{ width: `${Math.min(100, (progress / reward.threshold) * 100)}%` }" />
        </div>
      </template>
      <p v-else class="font-grotesk text-xs opacity-60">{{ reward.requirement }}</p>
      <p v-if="statusNote" class="mt-2 text-xs font-bold font-grotesk">{{ statusNote }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Reward } from '~/types/lifestyle'

interface Props {
  reward: Reward
  /** Jumlah kehadiran terverifikasi; null = tidak ditampilkan */
  progress?: number | null
  statusNote?: string
}
const props = withDefaults(defineProps<Props>(), { progress: null, statusNote: '' })

const unlocked = computed(() => props.reward.threshold !== null && props.progress !== null && props.progress >= props.reward.threshold)
const kindIcon = computed(() => ({ achievement: 'lucide:award', community: 'lucide:shirt', partner: 'lucide:ticket', experience: 'lucide:sparkles' }[props.reward.kind]))
</script>
