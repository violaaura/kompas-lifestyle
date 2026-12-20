<template>
  <ol class="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
    <li v-for="n in slots" :key="n">
      <button
        type="button"
        :disabled="!stampFor(n)"
        class="relative flex aspect-[4/3] w-full flex-col justify-between border border-dashed p-2.5 text-left transition-colors" :class="[
          stampFor(n) ? 'border-brc-cobalt bg-white hover:bg-brc-cobalt/5' : 'cursor-default border-brc-ink/35',
          selected === n ? 'ring-2 ring-brc-cobalt ring-offset-2 ring-offset-brc-paper' : '',
        ]"
        :aria-label="stampFor(n) ? `Stempel ${pad(n)}, Vol. ${stampFor(n)!.volume}` : `Slot ${pad(n)} kosong`"
        @click="emit('select', n)"
      >
        <span class="font-anton text-2xl leading-none text-brc-cobalt">{{ pad(n) }}</span>
        <span v-if="stampFor(n)" class="pointer-events-none absolute right-3 top-1/2 grid h-16 w-16 -translate-y-1/2 animate-stamp place-items-center rounded-full border-[3px] border-brc-cobalt text-center text-brc-cobalt md:h-20 md:w-20">
          <span class="font-anton text-xs uppercase leading-tight">BRC<br>Vol.{{ stampFor(n)!.volume }}</span>
        </span>
        <span v-if="n === 3" class="absolute right-2 top-2 bg-brc-cobalt px-1.5 py-0.5 font-spacemono text-[9px] font-bold uppercase text-white">Active member</span>
        <span class="font-spacemono text-[10px] text-brc-ink/60">
          <template v-if="stampFor(n)">VOL.{{ stampFor(n)!.volume }} &nbsp; {{ formatDate(stampFor(n)!.date, 'dd/MM/yyyy') }}</template>
          <template v-else>VOL.____ &nbsp; __/__/____</template>
        </span>
      </button>
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { Attendance } from '~/types/lifestyle'

interface Props {
  stamps: Attendance[]
  start: number
  selected?: number | null
}
const props = withDefaults(defineProps<Props>(), { selected: null })
const emit = defineEmits<{ select: [slot: number] }>()
const slots = computed(() => Array.from({ length: 6 }, (_, i) => props.start + i))
const stampFor = (n: number) => props.stamps[n - 1] ?? null
const pad = (n: number) => String(n).padStart(2, '0')
</script>
