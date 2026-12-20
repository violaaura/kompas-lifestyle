<template>
  <!--
    Struktur ringkas:
    cara gabung (+ kartu status) → passport (BRC) → benefit & reward → FAQ.
  -->
  <div class="space-y-6 pt-10 md:space-y-8 md:pt-14" :class="[ui.container]">
    <!-- 1. Cara gabung + kartu status -->
    <section class="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div class="rounded-3xl p-6 px-0 md:p-10 lg:col-span-12">
        <h1 class="font-grotesk text-[34px] font-extrabold leading-[1.02] tracking-[-0.045em] md:text-[52px]">{{ membership ? 'Membership kamu.' : `Cara gabung ${community.shortName}.` }}</h1>
        <p v-if="guide.motto" class="mt-3 font-grotesk text-sm font-bold text-kl-cobalt">{{ guide.motto }}</p>
        <p v-else class="mt-3 max-w-xl text-kl-ink/70">{{ community.join.who }}</p>
        <ol class="mt-8 grid gap-4 md:grid-cols-3">
          <li v-for="(st, i) in howTo" :key="st.title" class="rounded-2xl bg-kl-ink/[0.04] p-5">
            <span class="grid h-9 w-9 place-items-center rounded-full bg-kl-cobalt font-grotesk text-sm font-bold text-white">{{ i + 1 }}</span>
            <p class="mt-4 font-grotesk font-bold">{{ st.title }}</p>
            <p class="mt-1 text-sm text-kl-ink/70">{{ st.body }}</p>
          </li>
        </ol>
        <p v-if="community.id === 'brc'" class="mt-6 flex items-start gap-2 text-sm font-semibold text-kl-ink/80">
          <Icon name="lucide:alert-circle" class="mt-0.5 h-4 w-4 shrink-0 text-kl-cobalt" />Registrasi tidak otomatis menjamin terpilih untuk setiap BRC Monthly Run.
        </p>
      </div>
    </section>

    <!-- 2. Passport (hanya komunitas yang memakainya: BRC) -->
    <section v-if="community.progression && guide.milestone" id="passport" class="scroll-mt-header grid gap-8 overflow-hidden rounded-3xl bg-kl-cobalt p-6 text-white md:p-10 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-7">
        <p class="font-grotesk text-sm font-bold text-ls-lime">Passport</p>
        <p class="mt-2 font-grotesk text-[30px] font-extrabold leading-[1.05] tracking-[-0.04em] md:text-[44px]">{{ guide.milestone.title }}</p>
        <p class="mt-3 max-w-xl text-white/80">{{ guide.milestone.body }}</p>
        <BaseAction v-if="isActive" :to="to('/account/passport')" variant="inverse" class="mt-6">Buka passport</BaseAction>
      </div>
      <div class="lg:col-span-5">
        <div class="flex justify-center gap-3 md:gap-4 lg:justify-end" aria-hidden="true">
          <span
            v-for="n in 3"
            :key="n"
            class="grid h-20 w-20 place-items-center rounded-full font-grotesk text-xs font-extrabold md:h-24 md:w-24" :class="[n <= verified ? 'bg-ls-lime text-ls-ink' : 'border-2 border-dashed border-white/40 text-white/60']"
          >{{ n <= verified ? 'STAMP' : `Run ${n}` }}</span>
        </div>
        <p class="mt-4 text-center text-sm text-white/80 lg:text-right">{{ isActive ? `${Math.min(verified, 3)}/3 run terverifikasi` : 'Passport aktif setelah kamu jadi member BRC.' }}</p>
      </div>
    </section>

    <!-- 3. Benefit & reward (yang sudah pasti) -->
    <section v-if="benefits.length || rewards.length" id="benefit" class="scroll-mt-header rounded-3xl p-6 px-0 md:p-10">
      <p class="font-grotesk text-[28px] font-extrabold leading-[1.02] tracking-[-0.045em] md:text-[40px]">Benefit & reward.</p>
      <div v-if="benefits.length || rewards.length" class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="b in benefits" :key="b.id" class="rounded-2xl bg-kl-ink/[0.04] p-5">
          <Icon :name="b.source === 'partner' ? 'lucide:ticket' : 'lucide:badge-check'" class="h-6 w-6 text-kl-cobalt" />
          <p class="mt-4 font-grotesk text-lg font-bold">{{ b.title }}</p>
          <p class="mt-1 text-sm text-kl-ink/70">{{ b.body }}</p>
        </div>
        <RewardCard v-for="r in rewards" :key="r.id" :reward="r" :progress="auth.isSignedIn ? progress : null" :status-note="noteFor(r.id)" />
      </div>
    </section>

    <!-- 4. Pertanyaan → FAQ & aturan main ada di Panduan -->
    <section class="flex flex-col gap-4 rounded-3xl p-6 px-0 pb-0 md:flex-row md:items-center md:justify-between md:p-8 md:pb-0">
      <div>
        <p class="font-grotesk text-2xl font-extrabold tracking-[-0.03em]">Masih ada pertanyaan?</p>
        <p class="mt-1 text-sm text-kl-ink/70">FAQ dan aturan main {{ community.shortName }} ada di Panduan.</p>
      </div>
      <BaseAction :to="hubPath('/about#faq')" variant="secondary" icon="lucide:arrow-right">Lihat FAQ</BaseAction>
    </section>
  </div>
</template>

<script setup lang="ts">
import { guideFor } from '~/data/communityGuides'

const { community, hubPath } = useCommunityHub('membership')
const { ui, to } = useConcept()
const auth = useAuthStore()
const { benefits: allBenefits, rewards: allRewards } = useCatalog()
useHead({ title: `Keanggotaan · ${community.shortName}` })
useHashScroll()

const membership = computed(() => auth.membershipFor(community.id))
const progress = computed(() => auth.verifiedCount(community.id))
// Hanya benefit & reward yang sudah pasti (dari BRC Passport / partner), tanpa konsep
const benefits = allBenefits.filter(b => b.communityId === community.id && b.confirmed)
const rewards = allRewards.filter(r => r.communityId === community.id && r.confirmed)

// Isi ringkas dari panduan komunitas (BRC: kurasi BRC Member Hub) + FAQ per komunitas
const guide = guideFor(community, [])
const howTo = community.id === 'brc' ? guide.howTo : community.join.steps.slice(0, 3)
const isActive = computed(() => !!membership.value && membership.value.status !== 'applicant')
const verified = computed(() => (isActive.value ? progress.value : 0))

function noteFor(id: string) {
  const red = auth.redemptions.find(r => r.rewardId === id)
  if (!red)
    return ''
  return red.state === 'issued' ? 'Sudah diterima' : 'Menunggu verifikasi BRC'
}
</script>
