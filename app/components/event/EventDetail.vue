<template>
  <!--
    Isi detail event, dipakai dua rute:
    - event komunitas → /communities/<slug>/events/<event>, di dalam hub komunitas (inHub: navbar komunitas tetap ada)
    - event tanpa komunitas (race Kompas) → /events/<event>
  -->
  <div>
    <!-- Header gambar -->
    <section class="relative border-b border-kl-ink/10">
      <div class="relative h-[300px] overflow-hidden md:h-[440px]">
        <BasePhoto :photo="event.cover" :width="1440" :height="520" eager />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>
      <div class="absolute inset-x-0 bottom-0 pb-8 text-white" :class="[ui.container]">
        <nav class="mb-3 flex flex-wrap items-center gap-1 text-xs text-white/80" aria-label="Breadcrumb">
          <!-- Di hub komunitas: Kegiatan → program; di luar hub: Event → komunitas -->
          <template v-if="inHub && community">
            <NuxtLink :to="to(`/communities/${community.slug}/activities`)" class="hover:underline">Kegiatan</NuxtLink>
            <template v-if="program">
              <Icon name="lucide:chevron-right" class="h-3 w-3" />
              <NuxtLink :to="to(`/communities/${community.slug}/activities/${program.slug}`)" class="hover:underline">{{ program.title }}</NuxtLink>
            </template>
          </template>
          <template v-else>
            <NuxtLink :to="to('/events')" class="hover:underline">Event</NuxtLink>
            <template v-if="community">
              <Icon name="lucide:chevron-right" class="h-3 w-3" />
              <NuxtLink :to="to(`/communities/${community.slug}`)" class="hover:underline">{{ community.shortName }}</NuxtLink>
            </template>
          </template>
        </nav>
        <div class="flex flex-wrap gap-1.5">
          <BaseTag :tone="statusTone[event.status]">{{ statusLabel[event.status] }}</BaseTag>
          <BaseTag tone="inverse">{{ event.kind }}</BaseTag>
        </div>
        <h1 class="mt-3 max-w-3xl font-grotesk text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl">{{ event.title }}</h1>
        <p class="mt-2 text-white/85">oleh {{ event.organizer }}</p>
      </div>
    </section>

    <div class="grid gap-10 py-10 last:pb-0 md:py-14 md:last:pb-0 lg:grid-cols-12" :class="[ui.container]">
      <article class="lg:col-span-7">
        <p class="text-lg" :class="[ui.body]">{{ event.summary }}</p>
        <div class="mt-6 space-y-4 text-kl-ink/80">
          <p v-for="p in event.description" :key="p">{{ p }}</p>
        </div>

        <h2 class="mt-10" :class="[ui.h3]">Siapa yang bisa ikut</h2>
        <ul class="mt-3 space-y-2">
          <li v-for="r in event.eligibility" :key="r" class="flex gap-2 text-sm"><Icon name="lucide:check" class="mt-0.5 h-4 w-4 shrink-0" :class="[ui.accentText]" />{{ r }}</li>
        </ul>

        <h2 class="mt-10" :class="[ui.h3]">Cara registrasi</h2>
        <div class="mt-3 p-5 rounded-2xl border border-kl-ink/10">
          <p class="font-bold">{{ modeLabel }}</p>
          <p class="mt-1" :class="[ui.muted]">{{ event.registration.detail }}</p>
        </div>

        <div v-if="event.memberAccess" class="mt-4 flex gap-3 p-5 rounded-2xl border border-kl-ink/10 bg-kl-tint">
          <Icon name="lucide:id-card" class="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p class="font-bold">Akses member</p>
            <p class="mt-1 text-sm">{{ event.memberAccess }}</p>
          </div>
        </div>

        <!-- Komunitas terkait (tidak perlu di hub komunitas: navbar komunitas sudah ada di atas) -->
        <NuxtLink v-if="community && !inHub" :to="to(`/communities/${community.slug}`)" class="group mt-10 flex items-center gap-4 p-4 rounded-2xl border border-kl-ink/10 hover:bg-kl-sand">
          <div class="h-16 w-16 shrink-0 overflow-hidden"><BasePhoto :photo="community.cover" :width="128" :height="128" /></div>
          <div class="min-w-0 flex-1">
            <p :class="ui.muted">Diselenggarakan komunitas</p>
            <p :class="ui.h3">{{ community.name }}</p>
          </div>
          <Icon name="lucide:arrow-right" class="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </NuxtLink>
      </article>

      <!-- Panel registrasi -->
      <aside class="lg:col-span-5">
        <div class="sticky top-[calc(var(--kl-header)+24px)] p-5 md:p-6 rounded-2xl border border-kl-ink/10 bg-white shadow-[0_12px_32px_rgba(20,20,20,0.08)]">
          <dl class="space-y-4 text-sm">
            <div class="flex gap-3">
              <Icon name="lucide:calendar" class="mt-0.5 h-5 w-5 shrink-0" :class="[ui.accentText]" />
              <div>
                <dt class="sr-only">Tanggal</dt>
                <dd class="font-bold">{{ event.dateTba ? 'Tanggal diumumkan resmi' : formatDate(event.startsAt, 'EEEE, d MMMM yyyy') }}</dd>
                <dd :class="ui.muted">{{ event.timeLabel }}</dd>
              </div>
            </div>
            <div class="flex gap-3">
              <Icon name="lucide:map-pin" class="mt-0.5 h-5 w-5 shrink-0" :class="[ui.accentText]" />
              <div>
                <dt class="sr-only">Lokasi</dt>
                <dd class="font-bold">{{ event.location }}</dd>
                <dd :class="ui.muted">{{ event.city }}</dd>
              </div>
            </div>
            <!-- Jumlah peserta (field `stats` di events.json), mis. "700+ pendaftar · 160 pelari" -->
            <div v-if="participants" class="flex gap-3">
              <Icon name="lucide:users" class="mt-0.5 h-5 w-5 shrink-0" :class="[ui.accentText]" />
              <div>
                <dt class="sr-only">Peserta</dt>
                <dd class="font-bold">{{ participants }}</dd>
                <dd :class="ui.muted">{{ event.status === 'past' ? 'Jumlah peserta' : 'Perkiraan peserta' }}</dd>
              </div>
            </div>
          </dl>
          <div v-if="event.access.length" class="mt-4 flex flex-wrap gap-1.5">
            <BaseTag v-for="a in event.access" :key="a" tone="neutral">{{ accessText[a] }}</BaseTag>
          </div>

          <div class="mt-5 pt-5 border-t border-kl-ink/10">
            <!-- Sudah terdaftar -->
            <template v-if="registration">
              <div class="flex items-start gap-3 p-3 rounded-2xl border border-kl-ink/10 bg-kl-tint">
                <Icon name="lucide:circle-check" class="mt-0.5 h-5 w-5 shrink-0" />
                <div class="text-sm">
                  <p class="font-bold">{{ regStateLabel }}</p>
                  <p>Via {{ registration.via }} · {{ formatDate(registration.registeredAt, 'd MMM yyyy') }}</p>
                </div>
              </div>
              <div class="mt-3 flex gap-2">
                <BaseAction :to="to('/account/activities')" variant="secondary" size="sm" block>Aktivitas saya</BaseAction>
                <BaseAction variant="text" size="sm" @click="cancel">Batalkan</BaseAction>
              </div>
            </template>

            <template v-else-if="event.status === 'past'">
              <BaseAction block disabled>Event sudah lewat</BaseAction>
            </template>

            <template v-else-if="event.registration.mode === 'external'">
              <BaseAction :href="event.registration.externalUrl" block size="lg" icon="lucide:external-link">{{ event.registration.label }}</BaseAction>
              <p class="mt-2 text-center text-xs" :class="[ui.muted]">Kamu akan diarahkan ke situs penyelenggara.</p>
            </template>

            <template v-else-if="event.status === 'soon'">
              <BaseAction block size="lg" icon="lucide:bell" @click="remind">{{ reminded ? 'Pengingat aktif' : event.registration.label }}</BaseAction>
              <p class="mt-2 text-center text-xs" :class="[ui.muted]">Registrasi belum dibuka.</p>
            </template>

            <template v-else>
              <BaseAction block size="lg" @click="rsvpOpen = true">{{ event.registration.label }}</BaseAction>
              <p v-if="event.registration.mode === 'curated'" class="mt-2 text-center text-xs" :class="[ui.muted]">Registrasi tidak otomatis menjamin terpilih.</p>
            </template>
          </div>

          <button type="button" class="mt-4 flex w-full items-center justify-center gap-1.5 text-sm" :class="[ui.muted]" @click="share">
            <Icon name="lucide:share-2" class="h-4 w-4" />Salin tautan event
          </button>
        </div>
      </aside>
    </div>

    <!-- Galeri kegiatan yang sudah berlangsung — tile pertama lebar, hitam-putih → berwarna saat hover.
         Klik foto membuka popup galeri layar penuh. -->
    <section v-if="gallery.length" id="galeri" class="scroll-mt-header pb-14 last:pb-0" :class="[ui.container]">
      <BaseSectionHead title="Galeri" :lede="`${gallery.length} foto`" />
      <!-- HP: 1 besar di atas (selebar konten) + 2 kolom di bawah, sama dengan Galeri hub komunitas. Desktop: satu baris 2:1:1 -->
      <div class="grid grid-cols-2 grid-rows-[220px] auto-rows-[160px] gap-3 md:grid-cols-4 md:grid-rows-[340px]">
        <button
          v-for="(p, i) in gallery.slice(0, 3)"
          :key="p.src"
          type="button"
          class="group relative cursor-zoom-in overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brc-cobalt" :class="[i === 0 ? 'col-span-2' : '']"
          :aria-label="i === 2 && gallery.length > 3 ? `Lihat semua ${gallery.length} foto` : `Buka foto ${i + 1} dari ${gallery.length}`"
          @click="openLightbox(i)"
        >
          <BasePhoto :photo="p" :width="i === 0 ? 760 : 380" :height="420" :img-class="`absolute inset-0 ${klPhotoHover}`" />
          <span v-if="i === 2 && gallery.length > 3" class="absolute inset-0 grid place-items-center bg-black/55 font-grotesk text-2xl font-extrabold tracking-[-0.03em] text-white md:text-3xl">+{{ gallery.length - 3 }} foto</span>
        </button>
      </div>
      <BaseLightbox v-model:open="lightboxOpen" v-model:index="lightboxIndex" :photos="gallery" :title="event.title" />
    </section>

    <section v-if="related.length" class="pb-16 last:pb-0" :class="[ui.container]">
      <BaseSectionHead kicker="Lainnya" title="Event terkait" :link-to="inHub && community ? to(`/communities/${community.slug}/activities`) : to('/events')" :link-label="inHub ? 'Semua kegiatan' : 'Semua event'" />
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <EventCard v-for="e in related" :key="e.id" :event="e" past-badge="Selesai" />
      </div>
    </section>

    <EventRsvpDialog :event="event" :open="rsvpOpen" @close="rsvpOpen = false" />
  </div>
</template>

<script setup lang="ts">
import type { EventItem, Photo } from '~/types/lifestyle'

interface Props {
  event: EventItem
  /** Ditampilkan di dalam hub komunitas (rute /communities/<slug>/events/<event>) */
  inHub?: boolean
}
const props = withDefaults(defineProps<Props>(), { inHub: false })

const { ui, to } = useConcept()
const route = useRoute()
const auth = useAuthStore()
const { show } = useToast()
const { communityById, programById, pastEvents, pastRaces, isUpcoming } = useCatalog()

// Halaman dipasang ulang tiap ganti event (rute berbeda), jadi cukup dibaca sekali
const event = props.event
const program = event.programId ? programById(event.programId) : null
// Event MVP membawa galeri foto kegiatan (bentuk data MvpEvent)
// Galeri hanya untuk event yang sudah berlangsung; tanpa foto event, pakai foto komunitas penyelenggara
const participants = (event as EventItem & { stats?: string }).stats ?? null
const gallery = computed<Photo[]>(() => {
  if (isUpcoming(event))
    return []
  const own = (event as EventItem & { gallery?: Photo[] }).gallery ?? []
  if (own.length)
    return own
  const c = communityById(event.communityId)
  return c ? [c.cover, ...c.gallery].filter((p, i, all) => all.findIndex(x => x.src === p.src) === i) : []
})
// Popup galeri layar penuh
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
function openLightbox(i: number) {
  lightboxIndex.value = i
  lightboxOpen.value = true
}
const community = communityById(event.communityId)
const registration = computed(() => auth.registrationFor(event.id))
const rsvpOpen = ref(false)
// Kembali dari login/daftar dengan niat mendaftar (?rsvp=1): buka lagi form daftar
onMounted(() => {
  if (route.query.rsvp) {
    rsvpOpen.value = auth.isSignedIn
    navigateTo({ query: {} }, { replace: true })
  }
})
const reminded = ref(false)

const modeLabel = computed(() => ({
  internal: 'Registrasi langsung di SIRKEL',
  curated: 'Registrasi dikurasi',
  external: 'Registrasi di situs penyelenggara',
  info: 'Informasi',
}[event.registration.mode]))

const regStateLabel = computed(() => ({
  registered: event.registration.mode !== 'curated' ? 'Terdaftar' : registration.value?.via === 'Kuota member' ? 'Terdaftar via kuota member · menunggu konfirmasi slot' : 'Terdaftar · menunggu hasil kurasi',
  confirmed: 'RSVP terkonfirmasi',
  waitlist: 'Di waitlist',
  cancelled: 'Dibatalkan',
}[registration.value?.state ?? 'registered']))

// Event terkait: untuk sementara event yang sudah lewat, terbaru dulu — dari komunitas yang sama,
// atau race Kompas lain untuk event tanpa komunitas (Borobudur Marathon cukup satu edisi)
const related = (event.communityId ? pastEvents.filter(e => e.communityId === event.communityId) : pastRaces)
  .filter(e => e.id !== event.id)
  .slice(0, 4)

function cancel() {
  auth.cancelRegistration(event.id)
  show('Registrasi dibatalkan. Terima kasih sudah mengabari.', 'info')
}
function remind() {
  if (!auth.isSignedIn) {
    navigateTo(to(`/login?redirect=${encodeURIComponent(route.fullPath)}`))
    return
  }
  reminded.value = true
  show('Kami ingatkan saat registrasi dibuka (simulasi).', 'info')
}
async function share() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    show('Tautan disalin', 'info')
  }
  catch {
    show('Tidak bisa menyalin tautan di browser ini', 'info')
  }
}
</script>
