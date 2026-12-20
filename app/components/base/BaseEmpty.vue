<template>
  <!-- Dengan ilustrasi (image): tanpa bingkai putus-putus, ilustrasi jadi pusat perhatian -->
  <div class="flex flex-col items-center px-6 text-center" :class="[image ? 'py-8' : 'py-14 rounded-2xl border border-dashed border-kl-ink/20']">
    <img v-if="image" :src="image" alt="" width="1254" height="1254" loading="lazy" class="h-auto w-56 mix-blend-multiply md:w-64">
    <span v-else-if="emoji" class="text-5xl leading-none" aria-hidden="true">{{ emoji }}</span>
    <Icon v-else :name="icon" class="h-8 w-8 text-kl-ink/40" />
    <p class="font-grotesk text-xl font-semibold tracking-[-0.02em]" :class="[image ? 'mt-2 md:text-2xl' : 'mt-3']">{{ title }}</p>
    <p v-if="body" class="mt-1" :class="[image ? 'max-w-md' : 'max-w-sm', ui.muted]">{{ body }}</p>
    <div v-if="$slots.default" class="mt-5"><slot /></div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  body?: string
  icon?: string
  /** Emoji sebagai ilustrasi kecil, menggantikan ikon */
  emoji?: string
  /** Ilustrasi persegi (URL aset), menggantikan ikon/emoji */
  image?: string
}
withDefaults(defineProps<Props>(), { body: '', icon: 'lucide:search-x', emoji: '', image: '' })
const { ui } = useConcept()
</script>
