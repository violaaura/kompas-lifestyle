<template>
  <div>
    <h1 :class="ui.h2">Komunitas saya</h1>
    <p class="mt-2" :class="[ui.body]">Satu akun, beberapa membership. Status dan benefit tiap komunitas berbeda.</p>

    <div v-if="auth.memberships.length" class="mt-6 space-y-4">
      <article v-for="m in auth.memberships" :key="m.communityId" class="grid overflow-hidden md:grid-cols-12 rounded-2xl border border-kl-ink/10 bg-white">
        <div class="aspect-[16/9] overflow-hidden md:col-span-4 md:aspect-auto"><BasePhoto :photo="c(m.communityId).cover" :width="400" :height="300" /></div>
        <div class="p-5 md:col-span-8">
          <div class="flex flex-wrap items-center gap-2">
            <BaseTag :tone="m.status === 'applicant' ? 'warning' : m.status === 'active-member' ? 'brand' : 'success'">{{ m.statusLabel }}</BaseTag>
            <span :class="ui.muted">{{ c(m.communityId).categoryLabel }}</span>
          </div>
          <p class="mt-2" :class="[ui.h3]">{{ c(m.communityId).name }}</p>
          <dl class="mt-3 grid gap-3 text-sm sm:grid-cols-3">
            <div><dt :class="ui.muted">Sejak</dt><dd class="font-bold">{{ formatDate(m.since, 'd MMM yyyy') }}</dd></div>
            <div v-if="m.memberNo"><dt :class="ui.muted">No. member</dt><dd class="font-bold">{{ m.memberNo }}</dd></div>
            <div><dt :class="ui.muted">Kehadiran terverifikasi</dt><dd class="font-bold">{{ auth.verifiedCount(m.communityId) }}</dd></div>
          </dl>
          <p v-if="m.why" class="mt-3 italic" :class="[ui.muted]">“{{ m.why }}”</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <BaseAction :to="to(`/communities/${c(m.communityId).slug}`)" size="sm">Buka komunitas</BaseAction>
            <BaseAction v-if="c(m.communityId).sections.includes('passport')" :to="to('/account/passports')" variant="secondary" size="sm">Passport</BaseAction>
            <BaseAction variant="text" size="sm" @click="confirmLeave = m.communityId">Keluar dari komunitas</BaseAction>
          </div>
        </div>
      </article>
    </div>
    <BaseEmpty v-else class="mt-6" title="Belum bergabung dengan komunitas" icon="lucide:users">
      <BaseAction :to="to(communitiesPath)">Temukan komunitas</BaseAction>
    </BaseEmpty>

    <section v-if="suggestions.length" class="mt-10">
      <p class="mb-4" :class="[ui.h3]">Mungkin kamu suka</p>
      <div class="grid gap-4 sm:grid-cols-2">
        <CommunityCard v-for="s in suggestions" :key="s.id" :community="s" @join="joinId = $event" />
      </div>
    </section>

    <BaseDialog :open="!!confirmLeave" title="Keluar dari komunitas?" size="sm" @close="confirmLeave = null">
      <p :class="ui.body">Status dan riwayatmu di {{ confirmLeave ? c(confirmLeave).name : '' }} akan dihapus dari akun demo ini. Kamu bisa bergabung lagi kapan saja.</p>
      <div class="mt-5 flex justify-end gap-2">
        <BaseAction variant="secondary" @click="confirmLeave = null">Batal</BaseAction>
        <BaseAction @click="leave">Ya, keluar</BaseAction>
      </div>
    </BaseDialog>
    <CommunityJoinDialog v-if="joinId" :community="c(joinId)" :open="!!joinId" @close="joinId = null" />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Komunitas saya' })
const { ui, to } = useConcept()
const auth = useAuthStore()
const { show } = useToast()
const { communityById, activeCommunities, communitiesPath } = useCatalog()
const c = (id: string) => communityById(id)!
const confirmLeave = ref<string | null>(null)
const joinId = ref<string | null>(null)
const suggestions = computed(() => activeCommunities.filter(x => !auth.membershipFor(x.id)))

function leave() {
  if (confirmLeave.value) {
    const name = c(confirmLeave.value).shortName
    auth.leaveCommunity(confirmLeave.value)
    show(`Kamu keluar dari ${name}`, 'info')
  }
  confirmLeave.value = null
}
</script>
