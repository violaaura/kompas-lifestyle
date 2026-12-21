<template>
  <!--
    Home sebagai produk (dashboard bento interaktif).
    Semua item memakai komponen bersama: CommunityCard, BaseAction, BasePhoto.
  -->
  <div class="min-h-screen bg-kl-paper">
    <!-- 1. Pembuka terbuka (tanpa kotak): judul besar + minat, foto lengkung & bulat di kanan -->
    <div class="relative mb-8 md:mb-10">
      <!-- KV SIRKEL: bidang ivory polos; aksen geometris (lingkaran) ada di sisi foto -->
      <section class="relative grid items-center gap-10 pb-10 pt-10 md:pb-14 md:pt-16 lg:grid-cols-12 lg:gap-8" :class="[ui.container]">
        <div class="min-w-0 lg:col-span-7">
          <!-- Kalimat umum (homepage.json), tidak khusus satu komunitas atau olahraga -->
          <h1 v-if="hero" :class="ui.display">{{ hero.title }} <span class="text-kl-cobalt">{{ hero.highlight }}</span></h1>
          <p v-if="hero" class="mt-6 max-w-xl text-lg leading-relaxed text-kl-ink/70">{{ hero.lede }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BaseAction :to="to(communitiesPath)" size="lg" icon="lucide:arrow-right">Jelajahi komunitas</BaseAction>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none lg:pl-8">
          <!-- Aksen KV SIRKEL: lengkung vermilion di belakang foto, lingkaran cobalt di depan foto, titik kuning (bentuk geometris, warna kontras) -->
          <div class="absolute inset-y-0 -right-3 left-5 translate-x-3 -translate-y-3 rounded-b-[32px] rounded-t-full bg-sirkel-vermilion lg:left-11" aria-hidden="true" />
          <div class="absolute -bottom-6 -left-2 z-10 h-24 w-24 rounded-full bg-sirkel-cobalt md:h-28 md:w-28 lg:left-2" aria-hidden="true" />
          <div class="absolute -top-2 left-8 h-8 w-8 rounded-full bg-sirkel-yellow lg:left-14" aria-hidden="true" />
          <div class="relative aspect-[4/5] overflow-hidden rounded-b-[32px] rounded-t-full">
            <!-- Foto asli member komunitas Kompas (BRC Member Hub), bukan foto stok -->
            <BasePhoto v-if="hero" :photo="hero.image" :width="560" :height="700" eager img-class="grayscale contrast-[1.05]" />
          </div>
        </div>
      </section>
    </div>

    <div class="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-6" :class="[ui.container]">
      <!-- 5. Fase MVP: race Kompas yang sudah berlangsung (portofolio) yang sudah lewat (The Ultimate 10K Series, Borobudur Marathon).
           Belum ada race di data: bagian ini tidak ditampilkan di beranda (halaman Event punya empty state-nya). -->
      <section v-if="pastRaces.length" class="flex flex-col lg:col-span-12" :class="[panel]">
        <BaseSectionHead compact title="Event yang pernah kami gelar" :link-to="to('/events')" link-label="Semua event" />
        <!-- Grid 12 kolom (desktop): 7×2 + 5×2 (dua baris 160px), lalu 4/4/4 dengan rasio 3:2 (baris ketiga mengikuti rasio).
             HP: 2 kolom — 2×2, 2×1, 1×1 + 1×1, 2×1 -->
        <div class="grid flex-1 auto-rows-[140px] grid-cols-2 gap-3 md:auto-rows-auto md:grid-cols-12 md:grid-rows-[160px_160px] md:gap-6">
          <NuxtLink
            v-for="(e, i) in pastRaces"
            :key="e.id"
            :to="eventHref(e)" :target="eventTarget(e)"
            class="group relative overflow-hidden rounded-2xl text-white" :class="[raceTile(i).span]"
          >
            <BasePhoto :photo="e.cover" :width="raceTile(i).w" :height="raceTile(i).h" img-class="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
            <span class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden="true" />
            <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 font-grotesk text-[11px] font-semibold text-ls-ink md:left-4 md:top-4">Selesai</span>
            <span class="absolute inset-x-0 bottom-0 p-3 md:p-4">
              <span class="block font-grotesk font-extrabold tracking-[-0.04em] text-ls-lime" :class="[raceTile(i).date]">{{ formatDate(e.startsAt, 'd MMM yyyy') }}</span>
              <span class="block font-grotesk font-bold leading-tight tracking-[-0.02em]" :class="[raceTile(i).title]">{{ e.title }}</span>
            </span>
          </NuxtLink>
        </div>
      </section>


      <!-- 7. Merchandise -->
      <section class="lg:col-span-12" :class="[panel]">
        <BaseSectionHead compact title="Bawa pulang ceritanya" :link-to="to('/merch')" link-label="Semua merchandise" />
        <!-- Produk sungguhan Gerai Kompas, kartu ala KV; harga di bawah nama & seri, harga coret jika diskon.
             HP & tablet: scroller selebar layar (margin negatif kiri-kanan sebesar jarak ke tepi layar), jadi kartu yang
             digeser menempel ke kedua tepi layar; padding & scroll-padding = jarak tepi layar ke tepi konten
             (HP 24px, tablet 32+28px) supaya kartu pertama/terakhir tetap sejajar konten saat diam.
             Desktop (lg): tetap di dalam margin konten, 4 kartu utuh per tampilan, geser lewat tombol panah. -->
        <div class="relative">
          <div
            id="home-merch"
            ref="merchScroller"
            class="mx-[calc(50%-50vw)] flex snap-x scroll-px-6 gap-5 overflow-x-auto px-6 pb-2 md:scroll-px-[max(60px,calc((100vw-1280px)/2+60px))] md:px-[max(60px,calc((100vw-1280px)/2+60px))] lg:mx-0 lg:scroll-px-0 lg:px-0 lg:pb-0 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden"
          >
            <a v-for="m in merchItems" :key="m.url" :href="m.url" target="_blank" rel="noopener" class="group w-[230px] shrink-0 snap-start md:w-[260px] lg:w-[calc((100%-60px)/4)]">
              <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ls-sand">
                <img :src="m.image" :alt="m.name" loading="lazy" class="h-full w-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-105">
              </div>
              <p class="mt-3 truncate font-grotesk text-lg font-bold tracking-[-0.03em] group-hover:text-ls-cobalt">{{ m.name }}</p>
              <p class="truncate text-sm text-ls-ink/60">{{ m.series }}</p>
              <p class="mt-2 flex flex-wrap items-baseline gap-x-2 font-grotesk">
                <span class="text-base font-bold text-ls-ink">{{ m.price }}</span>
                <s v-if="m.originalPrice" class="text-sm text-ls-ink/45"><span class="sr-only">Harga sebelum diskon </span>{{ m.originalPrice }}</s>
              </p>
            </a>
          </div>
          <!-- Panah navigasi (desktop): lapisan setinggi foto produk (grid 4 kolom + satu kotak 4:5),
               tombol di tengah foto, setengahnya keluar ke margin. Hilang di ujung awal/akhir. -->
          <div v-if="merchItems.length > 4" class="pointer-events-none absolute inset-x-0 top-0 hidden grid-cols-4 gap-5 lg:grid">
            <div class="aspect-[4/5]" />
            <button
              v-for="nav in merchNav"
              :key="nav.dir"
              type="button"
              aria-controls="home-merch"
              :aria-label="nav.label"
              :disabled="nav.disabled"
              class="pointer-events-auto absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-kl-ink shadow-[0_4px_16px_rgba(0,0,0,0.12)] ring-1 ring-black/5 transition-[opacity,background-color,color] hover:bg-ls-cobalt hover:text-white disabled:pointer-events-none disabled:opacity-0"
              :class="[nav.dir < 0 ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2']"
              @click="scrollMerch(nav.dir)"
            >
              <Icon :name="nav.icon" class="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <!-- Komunitas (kiri, 8 kolom) + kolaborasi (kanan): setelah Event & Merchandise -->
      <!-- Desktop: jarak dari Merchandise ke judul Komunitas 60px → 90px (+50%); kartu kolaborasi ikut turun agar tetap sejajar -->
      <section v-if="communitySection" class="flex min-w-0 flex-col lg:col-span-8 lg:self-stretch" :class="[panel, singleCommunity ? 'lg:mt-[30px] lg:py-0' : '']">
        <BaseSectionHead compact :title="communitySection.title" :link-to="to(communitiesPath)" :link-label="communitySection.linkLabel" />
        <!-- Satu komunitas (MVP): foto di atas mengisi sisa panel agar sejajar kolom kanan, lalu logo + nama + ringkasan -->
        <template v-if="singleCommunity">
          <NuxtLink :to="to(`/communities/${singleCommunity.community.slug}`)" class="group relative block min-h-[160px] flex-1 overflow-hidden rounded-3xl" aria-hidden="true" tabindex="-1">
            <BasePhoto :photo="singleCommunity.image" :width="760" :height="440" img-class="absolute inset-0 grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
          </NuxtLink>
          <CommunityCard :community="singleCommunity.community" :description="singleCommunity.description" :cta-label="singleCommunity.ctaLabel" layout="spotlight" class="mt-6" />
        </template>
        <div v-else>
          <CommunityCard v-for="c in shownCommunities.slice(0, 4)" :key="c.community.id" :community="c.community" :description="c.description" layout="row" @join="joinId = $event" />
          <p v-if="!shownCommunities.length" class="py-3" :class="[ui.muted]">Komunitas baru akan terus bertambah.</p>
          <NuxtLink v-if="shownCommunities.length > 4" :to="to(communitiesPath)" class="mt-3 inline-flex items-center gap-1 text-sm" :class="[ui.link]">{{ shownCommunities.length - 4 }} komunitas lainnya <Icon name="lucide:arrow-right" class="h-4 w-4" /></NuxtLink>
        </div>
        <div v-if="soonCommunities.length" class="mt-auto pt-6">
          <NuxtLink :to="to(communitiesPath)" class="group flex items-center gap-3 rounded-2xl bg-kl-paper p-3 transition-colors hover:bg-kl-tint">
            <span class="flex shrink-0 -space-x-4">
              <CommunityMark v-for="c in soonCommunities.slice(0, 4)" :id="c.id" :key="c.id" :name="c.name" size="h-9 w-14 rounded-md ring-2 ring-kl-paper" />
            </span>
            <span class="min-w-0 flex-1 text-sm">
              <span class="block font-grotesk font-semibold">{{ soonCommunities.length }} komunitas segera hadir</span>
              <span class="block truncate" :class="[ui.muted]">{{ soonCommunities.map(c => c.name).join(', ') }}</span>
            </span>
            <Icon name="lucide:arrow-right" class="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </NuxtLink>
        </div>
      </section>

      <!-- Kolom kanan: kolaborasi, setinggi Komunitas -->
      <div class="flex min-w-0 flex-col gap-5 lg:col-span-4 lg:gap-6 lg:self-stretch" :class="[singleCommunity ? 'lg:mt-[30px]' : '']">
        <!-- 4. Partnership: foto mengisi sisa tinggi supaya tidak ada ruang kosong -->
        <section class="flex flex-1 flex-col bg-kl-ink" :class="[panelDark]">
          <p class="font-grotesk text-[30px] font-extrabold leading-[1.02] tracking-[-0.045em] md:text-[36px]">Mau kolaborasi bareng komunitas kami?</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <NuxtLink v-for="t in collabTypes" :key="t" :to="to(`/partnership?tipe=${encodeURIComponent(t)}#inquiry`)" class="!border-white/20 !bg-white/10 !text-white hover:!bg-white/20" :class="[ui.chip]">{{ t }}</NuxtLink>
          </div>
          <div class="relative mt-5 min-h-[140px] flex-1 overflow-hidden rounded-2xl">
            <BasePhoto :photo="photos.panelTalk" :width="400" :height="300" img-class="absolute inset-0 grayscale" />
            <!-- KV: foto bernuansa cobalt -->
            <BaseAction :to="to('/partnership')" variant="inverse" size="sm" class="absolute bottom-3 left-3" icon="lucide:arrow-right">Ajukan kolaborasi</BaseAction>
          </div>
        </section>
      </div>
    </div>

    <CommunityJoinDialog v-if="joinId" :community="communityById(joinId)!" :open="!!joinId" @close="joinId = null" />
  </div>
</template>

<script setup lang="ts">
import { photos } from '~/data/photos'
import { eventMerch, merchItems as gerai } from '~/data/merch'

const { ui, to } = useConcept()
// Konten beranda (homepage.json) & media BRC (community/brc/homepage.json)
const sirkel = useSirkelStore()
const hero = computed(() => sirkel.homepage?.hero)
const { communities, communityBySlug, pastRaces: allPastRaces, communityById, eventHref, eventTarget, communitiesPath } = useCatalog()

// Dua jenis panel saja, dipakai berulang. Di HP tanpa padding samping, jadi isi langsung sejajar margin halaman 24px
const panel = 'min-w-0 rounded-3xl py-5 md:p-7'
const panelDark = 'min-w-0 overflow-hidden rounded-3xl p-5 text-white md:p-7'

// "Bawa pulang ceritanya": 8 katalog Gerai Kompas (merchandise umum + merchandise event), tanpa label event
const merchItems = [...gerai, ...eventMerch].slice(0, 8)

const soonCommunities = communities.filter(c => c.status === 'coming-soon')
// Section Komunitas dari homepage.json: satu item = sorotan besar (foto + ringkasan), lebih dari satu = daftar
const communitySection = computed(() => sirkel.homepage?.communities)
const shownCommunities = computed(() => (communitySection.value?.items ?? []).flatMap((item) => {
  const community = communityBySlug(item.community)
  return community ? [{ ...item, community, image: item.image ?? community.cover }] : []
}))
const singleCommunity = computed(() => (shownCommunities.value.length === 1 && !soonCommunities.length ? shownCommunities.value[0]! : null))

// Carousel merchandise (desktop): panah geser satu halaman (4 kartu); panah hilang di ujung
const merchScroller = ref<HTMLElement | null>(null)
const { arrivedState: merchEdge } = useScroll(merchScroller, { offset: { left: 4, right: 4 } })
const merchNav = computed(() => [
  { dir: -1 as const, label: 'Produk sebelumnya', icon: 'lucide:arrow-left', disabled: merchEdge.left },
  { dir: 1 as const, label: 'Produk berikutnya', icon: 'lucide:arrow-right', disabled: merchEdge.right },
])
function scrollMerch(dir: 1 | -1) {
  const el = merchScroller.value
  if (!el)
    return
  const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0
  el.scrollBy({ left: dir * (el.clientWidth + gap), behavior: 'smooth' })
}

// Race Kompas yang pernah digelar (lihat useCatalog), maks. 5 di beranda: Borobudur Marathon selalu kartu besar,
// sisanya terbaru dulu
const pastRaces = [...allPastRaces]
  .sort((a, b) => Number(b.id.startsWith('borobudur')) - Number(a.id.startsWith('borobudur')))
  .slice(0, 5)
interface RaceTile { span: string, w: number, h: number, date: string, title: string }
const smallRaceTile: RaceTile = { span: 'md:col-span-4 md:aspect-[3/2]', w: 480, h: 320, date: 'text-sm md:text-base', title: 'text-sm md:text-base' }
const raceTiles: RaceTile[] = [
  { span: 'col-span-2 row-span-2 md:col-span-7', w: 840, h: 680, date: 'text-xl md:text-2xl', title: 'mt-1 text-2xl md:text-[28px]' },
  { span: 'col-span-2 md:col-span-5 md:row-span-2', w: 640, h: 600, date: 'text-base md:text-xl', title: 'text-base md:mt-1 md:text-2xl' },
  smallRaceTile,
  smallRaceTile,
  { ...smallRaceTile, span: 'col-span-2 md:col-span-4 md:aspect-[3/2]' },
]
const raceTile = (i: number) => raceTiles[i] ?? smallRaceTile

const joinId = ref<string | null>(null)
const collabTypes = ['Sponsorship', 'Brand Activation', 'Event Collaboration', 'Member Perks']
</script>
