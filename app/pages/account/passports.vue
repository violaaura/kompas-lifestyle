<template>
  <div>
    <h1 :class="ui.h2">Passport saya</h1>
    <p class="mt-2" :class="[ui.body]">Setiap komunitas bisa punya cara mencatat partisipasi sendiri. BRC memakai attendance passport dengan stempel.</p>

    <div v-if="tabs.length" class="mt-6 flex gap-2 overflow-x-auto">
      <button v-for="t in tabs" :key="t.id" type="button" class="shrink-0" :class="[active === t.id ? ui.chipActive : ui.chip]" @click="active = t.id">{{ t.label }}</button>
    </div>

    <div class="mt-6">
      <template v-if="active === 'brc' && brc">
        <PassportDigital v-if="brc.status !== 'applicant'" :user="auth.user!" :membership="brc" :attendance="auth.attendance" :demo="auth.user?.id === 'demo-user'" interactive />
        <BaseEmpty v-else title="Aplikasi BRC sedang dikurasi" body="Passport aktif setelah kamu terpilih dan mengikuti Monthly Run pertama." icon="lucide:stamp" />
      </template>
      <div v-else-if="activeCommunity" class="p-6 rounded-2xl border border-kl-ink/10 bg-white">
        <p :class="ui.h3">{{ activeCommunity.name }}</p>
        <p class="mt-2" :class="[ui.body]">Komunitas ini belum memakai sistem passport atau milestone. Riwayat kehadiranmu tetap tercatat di Aktivitas.</p>
        <p class="mt-4" :class="[ui.muted]">{{ auth.attendance.filter(a => a.communityId === activeCommunity!.id).length }} kehadiran tercatat</p>
        <BaseAction :to="to('/account/activities')" variant="secondary" size="sm" class="mt-4">Lihat aktivitas</BaseAction>
      </div>
      <BaseEmpty v-else title="Belum ada passport" body="Gabung komunitas seperti BRC untuk mulai mengumpulkan stempel." icon="lucide:stamp">
        <BaseAction :to="to('/communities/brc')">Kenalan dengan BRC</BaseAction>
      </BaseEmpty>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Passport saya' })
const { ui, to } = useConcept()
const auth = useAuthStore()
const { communityById } = useCatalog()

const brc = computed(() => auth.membershipFor('brc'))
const tabs = computed(() => auth.memberships.map(m => ({ id: m.communityId, label: communityById(m.communityId)?.shortName ?? m.communityId })))
const active = ref<string>(auth.memberships[0]?.communityId ?? '')
const activeCommunity = computed(() => communityById(active.value))
</script>
