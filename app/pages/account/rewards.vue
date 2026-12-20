<template>
  <div class="space-y-10">
    <div>
      <h1 :class="ui.h2">Rewards saya</h1>
      <p class="mt-2" :class="[ui.body]">Benefit yang tersedia, progres milestone, reward yang terbuka, dan riwayat penyerahan. Tidak ada poin atau koin.</p>
    </div>

    <section>
      <p class="mb-4" :class="[ui.h3]">Benefit tersedia</p>
      <div v-if="benefits.length" class="grid gap-4 sm:grid-cols-2">
        <div v-for="b in benefits" :key="b.id" class="flex gap-3 p-4 rounded-2xl border border-kl-ink/10 bg-white">
          <Icon :name="b.source === 'partner' ? 'lucide:ticket' : 'lucide:badge-check'" class="mt-0.5 h-5 w-5 shrink-0" :class="[ui.accentText]" />
          <div>
            <p class="font-bold">{{ b.title }}</p>
            <p :class="ui.muted">{{ communityById(b.communityId)?.shortName }} · {{ b.body }}</p>
            <BaseTag v-if="!b.confirmed" tone="muted" class="mt-2">Konsep</BaseTag>
          </div>
        </div>
      </div>
      <BaseEmpty v-else title="Belum ada benefit" body="Benefit muncul setelah kamu menjadi member komunitas." icon="lucide:gift" />

      <!-- Benefit dari langganan: hanya untuk komunitas tempat kamu berlangganan -->
      <template v-for="e in auth.entitlements" :key="e.communityId">
        <p v-if="communityById(e.communityId)?.subscription" class="mb-3 mt-6 font-bold" :class="[ui.muted]">Dari langganan {{ communityById(e.communityId)?.shortName }} (simulasi)</p>
        <div v-if="communityById(e.communityId)?.subscription" class="grid gap-4 sm:grid-cols-2">
          <div v-for="p in communityById(e.communityId)!.subscription!.perks" :key="p.title" class="flex gap-3 p-4 rounded-2xl border border-kl-ink/10 bg-white">
            <Icon name="lucide:lock-open" class="mt-0.5 h-5 w-5 shrink-0" :class="[ui.accentText]" />
            <div>
              <p class="font-bold">{{ p.title }}</p>
              <p :class="ui.muted">{{ p.body }}</p>
              <BaseTag v-if="!p.confirmed" tone="muted" class="mt-2">Konsep</BaseTag>
            </div>
          </div>
        </div>
      </template>
    </section>

    <section>
      <p class="mb-4" :class="[ui.h3]">Milestone & reward</p>
      <div v-if="rewards.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <RewardCard v-for="r in rewards" :key="r.id" :reward="r" :progress="auth.verifiedCount(r.communityId)" :status-note="noteFor(r.id)" />
      </div>
      <BaseEmpty v-else title="Belum ada milestone" icon="lucide:flag" />
    </section>

    <section>
      <p class="mb-4" :class="[ui.h3]">Riwayat penyerahan</p>
      <ul v-if="auth.redemptions.length" class="rounded-2xl border border-kl-ink/10 bg-white">
        <li v-for="r in auth.redemptions" :key="r.rewardId" class="flex items-center justify-between gap-3 p-4 text-sm">
          <span class="font-bold">{{ rewardById(r.rewardId)?.title }}</span>
          <span :class="ui.muted">{{ formatDate(r.date, 'd MMM yyyy') }}</span>
          <BaseTag :tone="r.state === 'issued' ? 'success' : 'warning'">{{ r.state === 'issued' ? 'Diterima' : 'Menunggu verifikasi BRC' }}</BaseTag>
        </li>
      </ul>
      <BaseEmpty v-else title="Belum ada reward yang diserahkan" body="Jersey member BRC tercatat di sini setelah milestone Active Member terverifikasi." icon="lucide:package-open" />
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Rewards saya' })
const { ui } = useConcept()
const auth = useAuthStore()
const { communityById, benefits: allBenefits, rewards: allRewards } = useCatalog()
const mine = computed(() => auth.memberships.filter(m => m.status !== 'applicant').map(m => m.communityId))
const benefits = computed(() => allBenefits.filter(b => mine.value.includes(b.communityId)))
const rewards = computed(() => allRewards.filter(r => mine.value.includes(r.communityId)))
const rewardById = (id: string) => allRewards.find(r => r.id === id)
function noteFor(id: string) {
  const r = auth.redemptions.find(x => x.rewardId === id)
  return r ? (r.state === 'issued' ? 'Sudah diterima' : 'Menunggu verifikasi BRC') : ''
}
</script>
