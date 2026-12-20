<template>
  <div>
    <h1 :class="ui.h2">Aktivitas saya</h1>
    <p class="mt-2" :class="[ui.body]">Registrasi, kegiatan yang sudah lewat, dan riwayat kehadiran.</p>

    <div class="mt-6 inline-flex p-1 rounded-full border border-kl-ink/20" role="tablist">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="tab === t.id"
        class="px-4 py-2 text-sm rounded-full font-grotesk font-semibold" :class="[tab === t.id ? 'bg-kl-ink text-kl-paper' : '']"
        @click="tab = t.id"
      >
        {{ t.label }} <span class="opacity-60">{{ t.count }}</span>
      </button>
    </div>

    <div class="mt-5 rounded-2xl border border-kl-ink/10 bg-white">
      <ul v-if="tab === 'upcoming' && upcoming.length">
        <AccountRegistrationRow v-for="r in upcoming" :key="r.eventId" :registration="r" />
      </ul>
      <ul v-else-if="tab === 'past' && past.length">
        <AccountRegistrationRow v-for="r in past" :key="r.eventId" :registration="r" />
      </ul>
      <table v-else-if="tab === 'attendance' && attendance.length" class="w-full text-left text-sm">
        <thead class="border-b border-kl-ink/10 font-grotesk">
          <tr><th class="px-4 py-3 font-bold">Kegiatan</th><th class="hidden px-4 py-3 font-bold sm:table-cell">Komunitas</th><th class="px-4 py-3 font-bold">Tanggal</th><th class="px-4 py-3 font-bold">Status</th></tr>
        </thead>
        <tbody>
          <tr v-for="a in attendance" :key="a.eventId" class="border-t border-kl-ink/20">
            <td class="px-4 py-3 font-bold">{{ eventById(a.eventId)?.title }}</td>
            <td class="hidden px-4 py-3 sm:table-cell">{{ communityById(a.communityId)?.shortName }}</td>
            <td class="px-4 py-3">{{ formatDate(a.date, 'd MMM yyyy') }}</td>
            <td class="px-4 py-3"><BaseTag :tone="a.verified ? 'success' : 'warning'">{{ a.verified ? 'Terverifikasi' : 'Menunggu' }}</BaseTag></td>
          </tr>
        </tbody>
      </table>
      <BaseEmpty v-else class="m-4" :title="emptyTitle" icon="lucide:calendar-x">
        <BaseAction :to="to('/events')" size="sm">Cari event</BaseAction>
      </BaseEmpty>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Aktivitas saya' })
const { ui, to } = useConcept()
const auth = useAuthStore()
const { eventById, communityById, isUpcoming } = useCatalog()

const upcoming = computed(() => auth.registrations.filter(r => eventById(r.eventId) && isUpcoming(eventById(r.eventId)!)))
const past = computed(() => auth.registrations.filter(r => eventById(r.eventId) && !isUpcoming(eventById(r.eventId)!)))
const attendance = computed(() => [...auth.attendance].sort((a, b) => b.date.localeCompare(a.date)))

const tab = ref<'upcoming' | 'past' | 'attendance'>('upcoming')
const tabs = computed(() => [
  { id: 'upcoming' as const, label: 'Mendatang', count: upcoming.value.length },
  { id: 'past' as const, label: 'Sudah lewat', count: past.value.length },
  { id: 'attendance' as const, label: 'Kehadiran', count: attendance.value.length },
])
const emptyTitle = computed(() => ({ upcoming: 'Belum ada registrasi mendatang', past: 'Belum ada registrasi yang lewat', attendance: 'Belum ada kehadiran tercatat' }[tab.value]))
</script>
