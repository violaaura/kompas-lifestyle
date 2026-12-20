<template>
  <!-- Kanal resmi komunitas di luar platform. Tidak tampil bila komunitas belum punya. -->
  <div v-if="community.officialLinks?.length" class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
    <span class="opacity-80">Kanal resmi {{ community.shortName }}:</span>
    <a
      v-for="l in community.officialLinks"
      :key="l.url"
      :href="l.url"
      target="_blank"
      rel="noopener"
      class="inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline font-grotesk" 
    >
      <Icon :name="l.icon" class="h-4 w-4" />{{ l.label }}<Icon name="lucide:arrow-up-right" class="h-3.5 w-3.5 opacity-70" />
    </a>
  </div>
</template>

<script setup lang="ts">
import type { Community } from '~/types/lifestyle'

interface Props {
  community: Community
}
defineProps<Props>()
</script>
