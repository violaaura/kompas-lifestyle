<template>
  <!--
    Identitas komunitas — satu sistem untuk semua thumbnail komunitas (direktori, panel, hub, sorotan).
    - BRC: logo ASLI dari BRC Membership Passport (PDF), file /img/communities/brc-logo.png, tidak digambar ulang.
    - Komunitas lain: nama komunitas sebagai teks (ganti dengan logo resmi saat komunitasnya dirilis).
    Selalu bidang persegi panjang berwarna + tipografi; tanpa wadah bulat atau badge.
    SVG ber-viewBox 200×125 (16:10) sehingga tetap proporsional di ukuran apa pun.
  -->
  <div class="relative flex items-center justify-center overflow-hidden" :class="[bare ? '' : brand.bg, size]" role="img" :aria-label="label">
    <svg viewBox="0 0 200 125" class="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <!-- BRC — aset asli, proporsi 417×209 dipertahankan -->
      <image v-if="key === 'brc'" :href="publicAsset('/img/communities/brc-logo.png')" x="28" y="27" width="144" height="72.2" preserveAspectRatio="xMidYMid meet" />

      <text v-else x="100" y="72" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="24" fill="#1C1C21">{{ name }}</text>
    </svg>
  </div>
</template>

<script setup lang="ts">
interface Props {
  /** id komunitas (folder sirkel/community/<id>/) */
  id: string
  /** nama untuk label aksesibilitas & fallback */
  name?: string
  /** kelas ukuran/bentuk dari pemanggil, mis. 'h-12 w-16 rounded-lg' */
  size?: string
  /** true = tanpa bidang warna (dipakai di atas latar bertema, mis. slide sorotan) */
  bare?: boolean
}
const props = withDefaults(defineProps<Props>(), { name: '', size: 'h-full w-full', bare: false })

const brands: Record<string, { bg: string, label: string }> = {
  brc: { bg: 'bg-brc-cobalt', label: 'Logo Blueprint Running Crew' },
}
const key = computed(() => props.id)
const brand = computed(() => brands[props.id] ?? { bg: 'bg-[#F2F2F4]', label: props.name })
const label = computed(() => brand.value.label || props.name)
</script>
