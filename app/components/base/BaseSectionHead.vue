<template>
  <!--
    Judul section. Tidak ada label kecil/eyebrow di atas judul — judul langsung bicara.
    Non-compact: tanpa garis pembatas (section sudah dipisah warna latar & jarak); judul + lede satu kelompok di kiri
    (tepi kiri sama, lede tepat di bawah judul), tautan di kanan sejajar dasar kelompok teks.
    HP (dua varian): judul & tautan tetap kiri-kanan bila muat satu baris; bila tidak, judul selebar penuh dan
    tautan turun ke baris bawah, rata kanan (flex-wrap + ml-auto).
  -->
  <div v-if="!compact" class="mb-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 md:mb-10 md:flex-nowrap md:gap-10">
    <div v-reveal :class="size === 'xl' ? 'max-w-4xl' : 'max-w-2xl'">
      <h2 :class="size === 'xl' ? ui.h2xl : ui.h2">{{ title }}</h2>
      <p v-if="lede" class="mt-3 max-w-xl" :class="[ui.body]">{{ lede }}</p>
    </div>
    <component
      :is="external ? 'a' : NuxtLinkComp"
      v-if="linkTo"
      v-bind="external ? { href: linkTo } : { to: linkTo }"
      class="group ml-auto inline-flex shrink-0 items-center gap-1.5 text-sm hover:no-underline md:pb-1" :class="[ui.link]"
    >
      <span class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">{{ linkLabel }}</span>
      <Icon :name="external ? 'lucide:arrow-up-right' : 'lucide:arrow-right'" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </component>
  </div>
  <div v-else class="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 md:flex-nowrap">
    <div :class="size === 'xl' ? 'max-w-4xl' : 'max-w-2xl'">
      <h2 :class="kvCompact">{{ kvTitle }}</h2>
      <p v-if="lede" class="mt-3 max-w-xl" :class="[ui.body]">{{ lede }}</p>
    </div>
    <template v-if="linkTo">
      <component
        :is="external ? 'a' : NuxtLinkComp"
        v-bind="external ? { href: linkTo } : { to: linkTo }"
        class="group ml-auto inline-flex shrink-0 items-center gap-1.5 text-sm" :class="[ui.link]"
      >
        {{ linkLabel }}
        <Icon :name="external ? 'lucide:arrow-up-right' : 'lucide:arrow-right'" class="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </component>
    </template>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  /** @deprecated label eyebrow tidak lagi ditampilkan; prop dipertahankan agar pemanggil lama tidak rusak */
  kicker?: string
  lede?: string
  linkTo?: string
  linkLabel?: string
  /** compact = judul di dalam panel/kartu (bento beranda) */
  compact?: boolean
  /** xl = judul besar ala editorial (beranda MVP) */
  size?: 'base' | 'xl'
}
const props = withDefaults(defineProps<Props>(), { kicker: '', lede: '', linkTo: '', linkLabel: 'Lihat semua', compact: false, size: 'base' })
const { ui } = useConcept()
// Compact: judul section ala KV — besar, rapat, diakhiri titik
const kvCompact = 'font-grotesk text-[28px] font-extrabold leading-[1.02] tracking-[-0.045em] text-kl-ink md:text-[40px]'
const kvTitle = computed(() => (/[.!?]$/.test(props.title) ? props.title : `${props.title}.`))
const NuxtLinkComp = resolveComponent('NuxtLink')
const external = computed(() => /^https?:\/\//.test(props.linkTo))
</script>
