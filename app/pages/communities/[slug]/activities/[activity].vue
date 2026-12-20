<template>
  <div v-if="program" class="pt-10 md:pt-14" :class="[ui.container]">
    <nav class="mb-6 flex flex-wrap items-center gap-1" :class="[ui.muted]" aria-label="Breadcrumb">
      <NuxtLink :to="hubPath()" class="hover:underline">{{ community.shortName }}</NuxtLink>
      <Icon name="lucide:chevron-right" class="h-3.5 w-3.5" />
      <NuxtLink :to="hubPath('/activities')" class="hover:underline">Activities</NuxtLink>
      <Icon name="lucide:chevron-right" class="h-3.5 w-3.5" />
      <span>{{ program.title }}</span>
    </nav>

    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <div class="aspect-[16/9] overflow-hidden rounded-2xl border border-kl-ink/10">
          <BasePhoto :photo="program.cover" :width="900" :height="506" eager />
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-2">
          <BaseTag tone="brand">{{ program.categoryLabel }}</BaseTag>
          <BaseTag tone="neutral" icon="lucide:repeat">{{ program.cadence }}</BaseTag>
        </div>
        <h1 class="mt-3" :class="[ui.h1]">{{ program.title }}</h1>
        <p class="mt-4 text-lg" :class="[ui.body]">{{ program.description }}</p>

        <h2 class="mt-10" :class="[ui.h3]">Yang akan kamu lakukan</h2>
        <ul class="mt-4 grid gap-3 sm:grid-cols-2">
          <li v-for="(w, i) in program.whatToExpect" :key="w" class="flex items-center gap-3 p-4 rounded-2xl border border-kl-ink/10">
            <span class="font-grotesk text-2xl font-bold text-kl-cobalt">0{{ i + 1 }}</span>
            <span class="text-sm font-bold">{{ w }}</span>
          </li>
        </ul>

        <div v-if="program.id === 'brc-monthly-run'" class="mt-10 p-5 rounded-2xl border border-kl-ink/10 bg-brc-paper">
          <p class="font-bold">Satu run, satu stempel</p>
          <p class="mt-1" :class="[ui.muted]">Selesaikan check-in resmi, minta Crew menstempel passport, tulis Vol. dan tanggalnya. Tiga run terverifikasi menjadikanmu Active Member.</p>
          <NuxtLink :to="hubPath('/membership#passport')" class="mt-3 inline-block text-sm" :class="[ui.link]">Lihat Digital Passport</NuxtLink>
        </div>
      </div>

      <aside class="lg:col-span-5">
        <div class="sticky top-[calc(var(--kl-header)+80px)] p-5 md:p-6 rounded-2xl border border-kl-ink/10 bg-white">
          <div class="flex items-center justify-between">
            <p :class="ui.h3">Jadwal</p>
            <div class="inline-flex p-1 text-xs rounded-full border border-kl-ink/15">
              <button v-for="w in (['upcoming', 'past'] as const)" :key="w" type="button" class="px-3 py-1.5 rounded-full font-grotesk font-semibold" :class="[when === w ? 'bg-kl-ink text-kl-paper' : '']" @click="when = w">
                {{ w === 'upcoming' ? 'Mendatang' : 'Sudah lewat' }}
              </button>
            </div>
          </div>
          <ul v-if="sessions.length" class="mt-4 space-y-2">
            <li v-for="e in sessions" :key="e.id">
              <NuxtLink :to="eventHref(e)" :target="eventTarget(e)" class="flex items-center gap-3 p-3 transition-colors border border-kl-ink/20 hover:border-kl-ink">
                <div class="w-12 shrink-0 text-center" :class="[ui.accentText]">
                  <p class="text-xl font-bold leading-none">{{ dateParts(e.startsAt).day }}</p>
                  <p class="text-[10px] font-bold uppercase">{{ dateParts(e.startsAt).month }}</p>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="truncate font-bold">{{ e.title }}</p>
                  <p class="truncate" :class="[ui.muted]">{{ e.timeLabel }} · {{ e.location }}</p>
                </div>
                <BaseTag :tone="statusTone[e.status]">{{ statusLabel[e.status] }}</BaseTag>
              </NuxtLink>
            </li>
          </ul>
          <BaseEmpty v-else class="mt-4" :title="when === 'upcoming' ? 'Belum ada sesi terjadwal' : 'Belum ada arsip'" body="Gabung komunitas untuk dapat kabar jadwal berikutnya." icon="lucide:calendar-clock" />
          <div class="mt-5">
            <BaseAction v-if="!membership" block @click="openJoin()">Gabung {{ community.shortName }}</BaseAction>
            <BaseAction v-else :to="hubPath('/activities#jadwal')" variant="secondary" block>Semua event {{ community.shortName }}</BaseAction>
          </div>
        </div>
      </aside>
    </div>

    <section v-if="others.length" class="mt-16">
      <BaseSectionHead kicker="Program lain" :title="`Lainnya di ${community.shortName}`" :link-to="hubPath('/activities')" link-label="Semua program" />
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <CommunityProgramCard v-for="p in others" :key="p.id" :program="p" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { community, hubPath } = useCommunityHub('activities')
const { ui } = useConcept()
const route = useRoute()
const auth = useAuthStore()
const { programBySlug, programs, events, isUpcoming, sortByDate, eventHref, eventTarget } = useCatalog()
const openJoin = inject<() => void>('openJoin', () => {})

const program = programBySlug(community.id, String(route.params.activity))
if (!program)
  throw createError({ statusCode: 404, statusMessage: 'Program tidak ditemukan', fatal: true })
useHead({ title: `${program.title} · ${community.shortName}` })

const membership = computed(() => auth.membershipFor(community.id))
// Tab awal: "Mendatang" kalau ada sesi yang tanggalnya sudah pasti; kalau belum ada (sesi berikutnya masih TBA),
// langsung "Sudah lewat". Sesi TBA tetap tampil saat tab Mendatang dibuka.
const hasUpcoming = events.some(e => e.programId === program.id && isUpcoming(e) && !e.dateTba)
const when = ref<'upcoming' | 'past'>(hasUpcoming ? 'upcoming' : 'past')
const sessions = computed(() => sortByDate(
  // Mendatang: hanya sesi bertanggal pasti (sesi TBA belum ditampilkan), sama dengan halaman Kegiatan
  events.filter(e => e.programId === program.id && (when.value === 'upcoming' ? isUpcoming(e) && !e.dateTba : !isUpcoming(e))),
  when.value === 'upcoming' ? 1 : -1,
))
const others = programs.filter(p => p.communityId === community.id && p.id !== program.id).slice(0, 3)
</script>
