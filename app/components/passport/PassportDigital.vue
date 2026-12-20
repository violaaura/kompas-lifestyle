<template>
  <div class="grid gap-6 lg:grid-cols-12">
    <!-- Kartu identitas member (terinspirasi halaman "Member ID" di passport fisik) -->
    <div class="lg:col-span-5">
      <div class="relative overflow-hidden bg-brc-paper p-5 text-brc-ink shadow-[0_16px_32px_rgba(0,0,0,0.10)] md:p-6">
        <div class="flex items-start justify-between">
          <div>
            <p class="font-grotesk font-semibold text-[10px] uppercase">This passport belongs to</p>
            <p class="font-grotesk font-extrabold text-5xl uppercase leading-[0.9] text-brc-cobalt">Member<br>ID</p>
          </div>
          <div class="grid h-24 w-20 place-items-center border border-dashed border-brc-ink/50 bg-white/60">
            <span class="font-grotesk font-extrabold text-3xl text-brc-cobalt">{{ initials }}</span>
          </div>
        </div>
        <dl class="mt-6 space-y-3 font-grotesk font-semibold text-xs">
          <div v-for="f in fields" :key="f.label" class="border-b border-brc-ink/30 pb-1.5">
            <dt class="text-[10px] uppercase text-brc-ink/60">{{ f.label }}</dt>
            <dd class="mt-0.5 text-sm font-bold">{{ f.value }}</dd>
          </div>
        </dl>
        <div class="mt-5 flex items-center justify-between">
          <span class="px-2 py-1 font-grotesk font-semibold text-[10px] font-bold uppercase" :class="[isActive ? 'bg-brc-cobalt text-white' : 'border border-brc-cobalt text-brc-cobalt']">{{ statusLabel }}</span>
          <span class="font-grotesk font-semibold text-[10px] text-brc-ink/60">Not transferable.</span>
        </div>
      </div>

      <!-- Milestone -->
      <div class="mt-5 p-5 rounded-2xl border border-kl-ink/10 bg-white">
        <div class="flex items-baseline justify-between">
          <p class="font-bold">Menuju Active Member</p>
          <p class="text-2xl font-bold" :class="[ui.accentText]">{{ Math.min(verified, 3) }}/3</p>
        </div>
        <div class="mt-3 grid grid-cols-3 gap-1.5">
          <span v-for="n in 3" :key="n" class="h-2.5 transition-colors duration-500" :class="[n <= verified ? 'bg-brc-cobalt' : 'bg-kl-ink/15']" />
        </div>
        <p class="mt-3" :class="[ui.muted]">
          <template v-if="verified >= 3">Milestone tercapai. Jersey member diberikan setelah verifikasi BRC.</template>
          <template v-else>{{ 3 - verified }} Monthly Run terverifikasi lagi untuk jadi Active Member.</template>
        </p>
        <div class="mt-4 flex items-center gap-3 p-3 border border-kl-ink/20">
          <Icon :name="verified >= 3 ? 'lucide:shirt' : 'lucide:lock'" class="h-6 w-6 shrink-0" :class="[verified >= 3 ? 'text-brc-cobalt' : 'opacity-40']" />
          <div class="text-sm">
            <p class="font-bold">Jersey Member BRC</p>
            <p :class="ui.muted">{{ verified >= 3 ? 'Menunggu verifikasi & penyerahan' : 'Terkunci · terbuka di 3 run terverifikasi' }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Halaman stempel -->
    <div class="lg:col-span-7">
      <div class="bg-brc-paper p-4 shadow-[0_16px_32px_rgba(0,0,0,0.10)] md:p-6">
        <div class="flex items-end justify-between gap-4">
          <div>
            <p class="font-grotesk font-semibold text-[10px] uppercase text-brc-ink/60">Attendance / Stamps {{ pageLabel }}</p>
            <p class="font-grotesk font-extrabold text-4xl uppercase text-brc-cobalt">Stamps</p>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" class="grid h-9 w-9 place-items-center border border-brc-ink/40 hover:bg-white disabled:opacity-30" :disabled="page === 0" aria-label="Halaman sebelumnya" @click="page--">
              <Icon name="lucide:chevron-left" class="h-4 w-4" />
            </button>
            <span class="w-14 text-center font-grotesk font-semibold text-xs">{{ page + 1 }}/{{ pages }}</span>
            <button type="button" class="grid h-9 w-9 place-items-center border border-brc-ink/40 hover:bg-white disabled:opacity-30" :disabled="page === pages - 1" aria-label="Halaman berikutnya" @click="page++">
              <Icon name="lucide:chevron-right" class="h-4 w-4" />
            </button>
          </div>
        </div>
        <PassportStampPage class="mt-4" :stamps="stamps" :start="page * 6 + 1" :selected="selected" @select="selected = $event" />
        <p class="mt-3 flex justify-between font-grotesk font-semibold text-[10px] text-brc-ink/60"><span>BRC PASSPORT</span><span>36 SLOT</span></p>
      </div>

      <!-- Detail stempel -->
      <div class="mt-5 p-5 rounded-2xl border border-kl-ink/10 bg-white" aria-live="polite">
        <template v-if="selectedStamp">
          <p :class="ui.kicker">Stempel {{ String(selected).padStart(2, '0') }}</p>
          <p class="mt-1" :class="[ui.h3]">BRC Monthly Run Vol. {{ selectedStamp.volume }}</p>
          <p class="mt-1" :class="[ui.muted]">{{ formatDate(selectedStamp.date, 'EEEE, d MMMM yyyy') }} · {{ eventById(selectedStamp.eventId)?.location }}</p>
          <p class="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-green-60"><Icon name="lucide:badge-check" class="h-4 w-4" />Terverifikasi oleh BRC</p>
          <NuxtLink v-if="eventById(selectedStamp.eventId)" :to="eventHref(eventById(selectedStamp.eventId)!)" :target="eventTarget(eventById(selectedStamp.eventId)!)" class="ml-4 text-sm" :class="[ui.link]">Lihat event</NuxtLink>
        </template>
        <p v-else :class="ui.muted">Klik stempel untuk melihat detail run. Cara kerjanya: check-in resmi → minta Crew stempel → tulis Vol. & tanggal → capai 3.</p>
      </div>

      <!-- Riwayat -->
      <div class="mt-5">
        <p class="mb-3" :class="[ui.h3]">Riwayat lari</p>
        <ul v-if="stamps.length" class="divide-y divide-kl-ink/20 rounded-2xl border border-kl-ink/10">
          <li v-for="(s, i) in sortedDesc" :key="s.eventId" class="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <span class="font-grotesk font-semibold text-xs opacity-60">#{{ String(stamps.length - i).padStart(2, '0') }}</span>
            <span class="flex-1 font-bold">Vol. {{ s.volume }}</span>
            <span :class="ui.muted">{{ formatDate(s.date, 'd MMM yyyy') }}</span>
            <BaseTag :tone="s.verified ? 'success' : 'warning'">{{ s.verified ? 'Terverifikasi' : 'Menunggu' }}</BaseTag>
          </li>
        </ul>
        <BaseEmpty v-else title="Belum ada stempel" body="Ikuti BRC Monthly Run pertamamu dan minta Crew menstempel passport." icon="lucide:stamp" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Attendance, CommunityMembership, UserAccount } from '~/types/lifestyle'

interface Props {
  user: UserAccount
  membership: CommunityMembership | null
  attendance: Attendance[]
  demo?: boolean
  interactive?: boolean
}
const props = withDefaults(defineProps<Props>(), { demo: false, interactive: false })
const { ui } = useConcept()
const { eventById, eventHref, eventTarget } = useCatalog()

const stamps = computed(() => props.attendance.filter(a => a.communityId === 'brc' && a.verified).sort((a, b) => a.date.localeCompare(b.date)))
const sortedDesc = computed(() => [...stamps.value].reverse())
const verified = computed(() => stamps.value.length)
const isActive = computed(() => verified.value >= 3 || props.membership?.status === 'active-member')
const statusLabel = computed(() => props.membership?.statusLabel ?? 'Belum member')
const initials = computed(() => props.user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())

const fields = computed(() => [
  { label: 'Name', value: props.user.name },
  { label: 'Member no.', value: props.membership?.memberNo ?? '—' },
  { label: 'Member since', value: props.membership ? formatDate(props.membership.since, 'd MMM yyyy') : '—' },
  { label: 'Instagram', value: props.user.instagram || '—' },
])

const pages = 6
const page = ref(0)
const pageLabel = computed(() => `${String(page.value * 6 + 1).padStart(2, '0')}–${String(page.value * 6 + 6).padStart(2, '0')}`)
const selected = ref<number | null>(stamps.value.length ? stamps.value.length : null)
const selectedStamp = computed(() => (selected.value ? stamps.value[selected.value - 1] ?? null : null))
</script>
