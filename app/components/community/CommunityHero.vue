<template>
  <!-- BRC: identitas dari BRC Passport (cobalt + logo asli) -->
  <section v-if="community.theme === 'brc' && media" class="relative overflow-hidden bg-brc-cobalt text-white">
    <!-- Video highlight asli BRC (BRC Member Hub) memenuhi banner, gradasi cobalt menjaga teks tetap terbaca -->
    <video
      ref="videoEl"
      :src="media.video"
      :poster="media.running.src"
      class="absolute inset-0 h-full w-full object-cover"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      aria-label="Video highlight BRC Monthly Run Vol.7"
    />
    <span class="absolute inset-0 bg-gradient-to-t from-brc-cobalt via-brc-cobalt/80 to-brc-cobalt/30 lg:bg-gradient-to-r lg:from-brc-cobalt lg:via-brc-cobalt/75 lg:to-transparent" aria-hidden="true" />
    <button type="button" class="absolute bottom-5 right-5 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-brc-cobalt transition-colors hover:bg-ls-lime md:bottom-8 md:right-8" :aria-label="muted ? 'Nyalakan suara' : 'Matikan suara'" @click="toggleSound">
      <Icon :name="muted ? 'lucide:volume-x' : 'lucide:volume-2'" class="h-5 w-5" />
    </button>
    <!-- Teks hero mengikuti Figma "03 BRC · Ringkasan": desktop mulai 96px dari atas banner, jarak breadcrumb→logo 20,
         logo→nama 16, nama→tagline 21, tagline→deskripsi 24; nama 48/32 ExtraBold, tagline 24/20 SemiBold, deskripsi 16/26.
         HP: ukuran nama & tagline diperkecil supaya tidak terpotong; breadcrumb tetap di atas, logo sampai deskripsi
         turun ke bawah banner dengan jarak 72px dari tepi bawah. -->
    <div class="relative grid gap-8 pb-[72px] pt-10 md:py-14 lg:grid-cols-12 lg:items-start lg:pt-24 min-h-[560px] lg:min-h-[620px]" :class="[ui.container]">
      <div class="flex flex-col lg:col-span-7">
        <nav class="mb-5 flex items-center gap-1 text-xs text-white/70" aria-label="Breadcrumb">
          <NuxtLink :to="to('/communities')" class="hover:text-white">Komunitas</NuxtLink><Icon name="lucide:chevron-right" class="h-3 w-3" /><span>BRC</span>
        </nav>
        <div class="mt-auto md:mt-0">
          <h1>
            <span class="sr-only">{{ community.name }}</span>
            <!-- Logo asli BRC dari Membership Passport -->
            <img :src="publicAsset('/img/communities/brc-logo.png')" alt="" width="417" height="209" class="block h-20 w-auto md:h-28">
          </h1>
          <p class="mt-4 font-grotesk text-[32px] font-extrabold uppercase leading-[34px] tracking-[-0.01em] md:whitespace-nowrap md:text-5xl md:leading-8">{{ community.name }}</p>
          <p class="mt-3 font-grotesk text-lg font-semibold leading-6 text-white/85 md:mt-[21px] md:text-2xl md:leading-5">{{ community.tagline }}</p>
          <p class="mt-5 max-w-lg text-base leading-[26px] text-white/85 md:mt-6">{{ community.summary }}</p>
          <CommunityOfficialLinks :community="community" class="mt-6 text-white/75" />
        </div>
      </div>
    </div>
  </section>


  <!-- Komunitas lain (tanpa identitas khusus): foto sampul + nama -->
  <section v-else class="relative overflow-hidden text-white bg-kl-ink">
    <div class="absolute inset-0 opacity-40">
      <BasePhoto :photo="community.cover" :width="1440" :height="640" eager />
    </div>
    <div class="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
    <div class="relative py-12 md:py-16" :class="[ui.container]">
      <nav class="mb-6 flex items-center gap-1 text-xs text-white/70 font-spacemono" aria-label="Breadcrumb">
        <NuxtLink :to="to('/communities')" class="hover:text-white">Komunitas</NuxtLink><Icon name="lucide:chevron-right" class="h-3 w-3" /><span>{{ community.name }}</span>
      </nav>
      <div class="mt-3 flex items-center gap-4">
        <CommunityMark v-if="community.isDemoContent" :id="community.id" :name="community.name" size="h-20 w-32 shrink-0 rounded-lg md:h-24 md:w-[154px]" />
        <h1 class="font-grotesk text-4xl font-bold tracking-[-0.03em] md:text-6xl">{{ community.name }}</h1>
      </div>
      <p class="mt-2 font-grotesk text-lg text-white/90">{{ community.tagline }}</p>
      <p class="mt-4 max-w-lg text-white/80">{{ community.summary }}</p>
      <div class="mt-8 flex flex-wrap items-center gap-3">
        <span v-if="membership" class="inline-flex items-center gap-2 bg-white px-4 py-3 text-sm font-bold text-grey-70 rounded-full font-grotesk">
          <Icon name="lucide:badge-check" class="h-4 w-4" /> {{ membership.statusLabel }}
        </span>
        <BaseAction v-else variant="inverse" size="lg" @click="emit('join')">Gabung {{ community.shortName }}</BaseAction>
        <BaseAction :to="to(`/communities/${community.slug}/activities`)" variant="on-dark" size="lg">Lihat kegiatan</BaseAction>
      </div>
      <CommunityOfficialLinks :community="community" class="mt-6 text-white/75" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Community } from '~/types/lifestyle'

interface Props {
  community: Community
}
const props = defineProps<Props>()
const emit = defineEmits<{ join: [] }>()
const { ui, to } = useConcept()
// Video & foto hero dari JSON komunitas (community/<slug>/homepage.json)
const media = computed(() => useSirkelStore().community(props.community.id)?.homepage.media)
const videoEl = ref<HTMLVideoElement | null>(null)
const muted = ref(true)
function toggleSound() {
  if (!videoEl.value)
    return
  muted.value = !muted.value
  videoEl.value.muted = muted.value
  if (!muted.value)
    videoEl.value.play()
}
const auth = useAuthStore()
const membership = computed(() => auth.membershipFor(props.community.id))
</script>
