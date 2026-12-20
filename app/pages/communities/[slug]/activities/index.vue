<template>
  <div class="pt-12 md:pt-16" :class="[ui.container]">
    <div class="mb-8">
      <div>
        <h1 :class="ui.h2">Kegiatan {{ community.shortName }}</h1>
        <p class="mt-2" :class="[ui.body]">Jadwal sesi dan program rutinnya, di satu tempat.</p>
      </div>
    </div>

    <!-- Jadwal sesi -->
    <section id="jadwal" class="scroll-mt-header">
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 :class="ui.h3">Jadwal</h2>
        <div class="inline-flex p-1 rounded-full border border-kl-ink/20" role="tablist">
          <button
            v-for="w in (['upcoming', 'past'] as const)"
            :key="w"
            type="button"
            role="tab"
            :aria-selected="when === w"
            class="px-4 py-2 text-sm transition-colors rounded-full font-grotesk font-semibold" :class="[when === w ? 'bg-kl-ink text-kl-paper' : '']"
            @click="when = w; limit = 4"
          >
            {{ w === 'upcoming' ? 'Mendatang' : 'Sudah lewat' }}
          </button>
        </div>
      </div>
      <div v-if="sessions.length" class="border-t border-kl-ink/10">
        <EventCard v-for="e in sessions.slice(0, limit)" :key="e.id" :event="e" layout="row" />
      </div>
      <!-- Mendatang kosong: empty state berilustrasi. Daftar & halaman detail event tetap dipakai begitu ada event bertanggal. -->
      <BaseEmpty
        v-else-if="when === 'upcoming'"
        :image="publicAsset('/img/empty/event-kosong.webp')"
        title="Belum ada event terjadwal"
        body="Kumpul seru berikutnya lagi kami siapin."
      >
        <div class="flex flex-wrap justify-center gap-3">
          <BaseAction @click="when = 'past'; limit = 4">Lihat event sebelumnya</BaseAction>
          <BaseAction v-if="instagram" :href="instagram.url" variant="secondary" icon="lucide:arrow-up-right">Pantau Instagram {{ community.shortName }}</BaseAction>
        </div>
      </BaseEmpty>
      <!-- Sudah lewat kosong (mis. komunitas baru): empty state berilustrasi, arahkan ke jadwal mendatang -->
      <BaseEmpty
        v-else
        :image="publicAsset('/img/empty/event-kosong.webp')"
        title="Belum ada kegiatan yang sudah lewat"
        :body="`Arsip kegiatan ${community.shortName} akan muncul di sini setelah sesi pertamanya selesai.`"
      >
        <BaseAction variant="secondary" @click="when = 'upcoming'; limit = 4">Lihat jadwal mendatang</BaseAction>
      </BaseEmpty>
      <div v-if="sessions.length > limit" class="mt-6 text-center">
        <BaseAction variant="secondary" @click="limit += 4">Muat lebih banyak ({{ sessions.length - limit }})</BaseAction>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { community } = useCommunityHub('activities')
const { ui } = useConcept()
useHashScroll()
const { events, isUpcoming, sortByDate } = useCatalog()
useHead({ title: `Kegiatan · ${community.shortName}` })

const instagram = community.officialLinks?.find(l => l.icon === 'lucide:instagram') ?? null

// Tab awal selalu "Mendatang". Kalau belum ada sesi bertanggal pasti, tampil empty state berilustrasi
// dengan tombol ke "Sudah lewat".
const when = ref<'upcoming' | 'past'>('upcoming')
const limit = ref(4)
// Mendatang hanya berisi event yang tanggalnya sudah pasti; sesi TBA (mis. Vol. berikutnya) belum ditampilkan
const sessions = computed(() => {
  const list = events.filter(e => e.communityId === community.id && (when.value === 'upcoming' ? isUpcoming(e) && !e.dateTba : !isUpcoming(e)))
  return sortByDate(list, when.value === 'upcoming' ? 1 : -1)
})
</script>
