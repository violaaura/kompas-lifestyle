<template>
  <span class="inline-flex items-center gap-1 whitespace-nowrap" :class="[toneClass]">
    <Icon v-if="icon" :name="icon" class="h-3.5 w-3.5" />
    <slot />
  </span>
</template>

<script setup lang="ts">
interface Props {
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'muted' | 'inverse'
  icon?: string
}
const props = withDefaults(defineProps<Props>(), { tone: 'neutral', icon: '' })

const toneClass = computed(() => [
  'rounded-full px-2.5 py-0.5 font-grotesk text-xs font-semibold',
  {
    neutral: 'bg-kl-ink/5 text-kl-ink/70',
    brand: 'bg-ls-cobalt text-white',
    success: 'bg-ls-lime text-ls-ink',
    warning: 'bg-[#FFF1DD] text-[#9A5B00]',
    muted: 'bg-kl-ink/5 text-kl-ink/50',
    inverse: 'bg-white/90 text-kl-ink',
  }[props.tone],
].join(' '))
</script>
