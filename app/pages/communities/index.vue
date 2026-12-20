<template>
  <div>
    <!-- Intro -->
    <section class="border-b border-kl-ink/10">
      <div class="py-12 md:py-16" :class="[ui.container]">
        <nav class="mb-4 flex items-center gap-1" :class="[ui.muted]" aria-label="Breadcrumb">
          <NuxtLink :to="to()" class="hover:underline">Beranda</NuxtLink><Icon name="lucide:chevron-right" class="h-3.5 w-3.5" /><span>Komunitas</span>
        </nav>
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-8">
            <h1 class="mt-3" :class="[ui.display]">Cari orang-orangmu.</h1>
          </div>
          <p class="lg:col-span-4" :class="[ui.body]">{{ activeCount > 1 ? 'Dari lari pagi sampai makan malam bareng orang baru.' : 'Komunitas yang dibangun Kompas, tempat kenalan dan ikut kegiatan bareng.' }} Satu akun SIRKEL untuk semua komunitas.</p>
        </div>
      </div>
    </section>


    <!-- Cari & filter dulu: tugas utama di direktori yang berisi banyak komunitas -->
    <div v-if="!single" class="sticky top-[var(--kl-header)] z-20 py-4 border-b border-kl-ink/10 bg-kl-paper/95 backdrop-blur">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center" :class="[ui.container]">
        <BaseSearch v-model="q" class="lg:w-80" placeholder="Cari komunitas…" label="Cari komunitas" />
        <div class="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:flex-wrap lg:px-0 lg:pb-0" role="tablist" aria-label="Filter kategori">
          <button
            v-for="c in categories"
            :key="c.id"
            type="button"
            role="tab"
            :aria-selected="cat === c.id"
            class="shrink-0" :class="[cat === c.id ? ui.chipActive : ui.chip]"
            @click="setCat(c.id)"
          >
            <span v-if="c.id !== 'all'" class="leading-none">{{ c.id === 'all' ? '' : interestEmoji[c.id] }}</span>{{ c.label }}
            <span class="text-xs" :class="[cat === c.id ? 'opacity-80' : 'opacity-50']">{{ countFor(c.id) }}</span>
          </button>
        </div>
      </div>
    </div>


    <!--
      Sorotan: bergilir antar komunitas featured; hanya di tampilan "Semua" tanpa pencarian.
      Satu bingkai tetap untuk semua slide (tinggi, rasio foto/konten, padding, radius sama) —
      isi slide tidak pernah menentukan tinggi carousel, jadi tidak ada lompatan saat berganti.
    -->
    <section v-if="showFeatured && spot && single" class="pt-8" :class="[ui.container]" aria-roledescription="carousel" aria-label="Komunitas sorotan">
      <div class="relative h-[500px] overflow-hidden md:h-[340px] rounded-2xl" :class="[slideBg(spot)]">
        <Transition mode="out-in" enter-active-class="transition-opacity duration-300" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-200" leave-to-class="opacity-0">
          <NuxtLink :key="spot.id" :to="to(`/communities/${spot.slug}`)" class="group grid h-full grid-rows-[200px_1fr] md:grid-cols-12 md:grid-rows-1">
            <div class="relative overflow-hidden md:col-span-5">
              <BasePhoto :photo="spot.gallery[0] ?? spot.cover" :width="640" :height="440" eager img-class="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div class="flex min-h-0 flex-col p-6 pb-16 md:col-span-7 md:p-10 md:pb-10">
              <CommunityMark
                :id="spot.id"
                :name="spot.name"
                :bare="spot.theme === 'brc'"
                :size="spot.theme === 'brc' ? '-ml-5 h-20 w-32 shrink-0 md:h-28 md:w-[180px]' : 'h-16 w-[102px] shrink-0 rounded-lg md:h-20 md:w-32'"
              />
              <p class="mt-4 text-sm font-grotesk font-semibold text-white/70">{{ spot.categoryLabel }}</p>
              <p class="mt-1.5 line-clamp-2 max-w-xl text-base leading-relaxed md:text-lg text-white/90">{{ spot.summary }}</p>
              <span class="mt-auto inline-flex items-center gap-2 text-sm font-grotesk font-semibold text-white">
                Masuk ke hub {{ spot.shortName }} <Icon name="lucide:arrow-right" class="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </NuxtLink>
        </Transition>
        <!-- Indikator di posisi tetap, di luar slide yang berganti -->
        <div v-if="featuredList.length > 1" class="absolute bottom-6 right-6 flex gap-1.5 md:bottom-10 md:right-10">
          <button
            v-for="(f, i) in featuredList"
            :key="f.id"
            type="button"
            :aria-label="`Sorot ${f.name}`"
            :aria-current="i === spotIndex"
            class="h-2 rounded-full transition-all duration-300 bg-white" :class="[i === spotIndex ? 'w-6' : 'w-2 opacity-40 hover:opacity-70']"
            @click="spotIndex = i"
          />
        </div>
      </div>
    </section>

    <!-- Directory (MVP satu komunitas tanpa "segera hadir": kosong, jadi tidak dirender) -->
    <section v-if="!single || soon.length" class="pt-10 md:pt-12" :class="[ui.container]">
      <template v-if="!single">
        <div class="mb-5 flex items-baseline justify-between">
          <p class="font-grotesk text-sm font-semibold">{{ active.length }} komunitas aktif</p>
          <button v-if="q || cat !== 'all'" type="button" class="text-sm" :class="[ui.link]" @click="reset">Reset filter</button>
        </div>

        <div v-if="active.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <CommunityCard v-for="c in active" :key="c.id" :community="c" @join="openJoin" />
        </div>
        <BaseEmpty v-else title="Belum ada komunitas aktif yang cocok" body="Coba kata kunci lain atau pilih kategori berbeda. Komunitas baru akan terus bertambah.">
          <BaseAction variant="secondary" size="sm" @click="reset">Tampilkan semua</BaseAction>
        </BaseEmpty>
      </template>

      <!-- Coming soon -->
      <div v-if="soon.length" id="segera-hadir" class="mt-16 scroll-mt-header">
        <div class="mb-6 flex flex-col gap-1 border-t-2 border-dashed border-kl-ink/40 pt-8">
          <h2 :class="ui.h2">Komunitas berikutnya</h2>
          <p class="mt-1" :class="[ui.muted]">Pratinjau konsep. Nama dan format belum final.</p>
        </div>
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <CommunityCard v-for="c in soon" :key="c.id" :community="c" />
        </div>
      </div>
    </section>

    <CommunityJoinDialog v-if="joinTarget" :community="joinTarget" :open="!!joinTarget" @close="joinTarget = null" />
  </div>
</template>

<script setup lang="ts">
import type { Community, InterestId } from '~/types/lifestyle'

useHead({ title: 'Komunitas' })
useHashScroll()
const { ui, to } = useConcept()
const { communities, interests, communityById } = useCatalog()
const route = useRoute()
const router = useRouter()

type Cat = InterestId | 'all'
const categories: { id: Cat, label: string }[] = [{ id: 'all', label: 'Semua' }, ...interests.map(i => ({ id: i.id, label: i.short }))]

const q = ref('')
const cat = ref<Cat>((categories.some(c => c.id === route.query.kategori) ? route.query.kategori : 'all') as Cat)
watch(() => route.query.kategori, (k) => { cat.value = (categories.some(c => c.id === k) ? k : 'all') as Cat })

const featuredList = communities.filter(c => c.featured && c.status === 'active')
const spotIndex = ref(0)
const spot = computed(() => featuredList[spotIndex.value] ?? null)
const showFeatured = computed(() => cat.value === 'all' && !q.value)
// Bergilir otomatis tiap 7 detik
useIntervalFn(() => { if (featuredList.length > 1) spotIndex.value = (spotIndex.value + 1) % featuredList.length }, 7000)
const matches = (c: Community) => {
  const text = `${c.name} ${c.summary} ${c.categoryLabel} ${c.tagline}`.toLowerCase()
  return (cat.value === 'all' || c.interest === cat.value) && (!q.value || text.includes(q.value.toLowerCase()))
}
const active = computed(() => communities.filter(c => c.status === 'active' && matches(c)))
const soon = computed(() => communities.filter(c => c.status === 'coming-soon' && matches(c)))
const activeCount = communities.filter(c => c.status === 'active').length
// Satu komunitas (MVP): cukup sorotan; filter & kartu yang sama di bawahnya jadi berulang
const single = activeCount <= 1
const countFor = (id: Cat) => communities.filter(c => c.status === 'active' && (id === 'all' || c.interest === id)).length

function setCat(id: Cat) {
  cat.value = id
  router.replace({ query: id === 'all' ? {} : { kategori: id } })
}
function reset() {
  q.value = ''
  setCat('all')
}

const joinTarget = ref<Community | null>(null)
function openJoin(id: string) {
  joinTarget.value = communityById(id)
}

// Latar slide sorotan — dipasang di bingkai (bukan di slide) supaya warna tidak berkedip saat transisi
function slideBg(c: { theme?: string }) {
  return c.theme === 'brc' ? 'bg-brc-cobalt text-white' : 'bg-kl-ink text-white'
}
</script>
