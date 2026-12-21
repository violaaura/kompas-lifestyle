<template>
  <!--
    Membership saya: satu kartu per komunitas, tiga status yang SENGAJA dipisah:
    Keanggotaan (status di komunitas) · Langganan (entitlement berbayar, simulasi) · Milestone (pencapaian).
  -->
  <div>
    <h1 :class="ui.h2">Membership saya</h1>
    <p class="mt-2" :class="[ui.body]">Satu akun, status berbeda di tiap komunitas. Langganan hanya berlaku di komunitas tempat kamu berlangganan.</p>

    <div v-if="auth.memberships.length" class="mt-6 space-y-5">
      <article v-for="m in auth.memberships" :key="m.communityId" class="p-5 md:p-6" :class="[card]">
        <div class="flex items-center gap-3">
          <span class="block h-10 w-16 shrink-0 overflow-hidden rounded"><CommunityMark :id="m.communityId" :name="c(m.communityId)?.name ?? ''" size="h-full w-full" /></span>
          <div class="min-w-0 flex-1">
            <p class="truncate font-bold">{{ c(m.communityId)?.name }}</p>
            <p :class="ui.muted">{{ c(m.communityId)?.categoryLabel }}</p>
          </div>
          <NuxtLink :to="to(`/communities/${c(m.communityId)?.slug}`)" class="shrink-0 text-sm" :class="[ui.link]">Buka</NuxtLink>
        </div>

        <dl class="mt-5 grid gap-px overflow-hidden sm:grid-cols-3 rounded-xl bg-kl-ink/10">
          <div :class="cell">
            <dt class="!text-xs" :class="[ui.muted]">Keanggotaan</dt>
            <dd class="mt-1 font-bold">{{ m.statusLabel }}</dd>
            <dd class="!text-xs" :class="[ui.muted]">Sejak {{ formatDate(m.since, 'd MMM yyyy') }}</dd>
          </div>
          <div :class="cell">
            <dt class="!text-xs" :class="[ui.muted]">Langganan</dt>
            <template v-if="auth.entitlementFor(m.communityId)">
              <dd class="mt-1 flex items-center gap-1.5 font-bold"><Icon name="lucide:badge-check" class="h-4 w-4" :class="[ui.accentText]" />Aktif · simulasi</dd>
              <dd class="!text-xs" :class="[ui.muted]">Sejak {{ formatDate(auth.entitlementFor(m.communityId)!.since, 'd MMM yyyy') }}</dd>
            </template>
            <dd v-else-if="c(m.communityId)?.subscription" class="mt-1 font-bold">Tidak berlangganan</dd>
            <dd v-else class="mt-1 font-bold">Tidak tersedia</dd>
          </div>
          <div :class="cell">
            <dt class="!text-xs" :class="[ui.muted]">Milestone</dt>
            <template v-if="c(m.communityId)?.progression && m.status !== 'applicant'">
              <dd class="mt-1 font-bold">{{ Math.min(auth.verifiedCount(m.communityId), 3) }}/3 run terverifikasi</dd>
              <dd class="!text-xs" :class="[ui.muted]">{{ auth.verifiedCount(m.communityId) >= 3 ? 'Active Member tercapai' : 'Menuju Active Member · tidak terpengaruh langganan' }}</dd>
            </template>
            <dd v-else-if="c(m.communityId)?.progression" class="mt-1 font-bold">Menunggu kurasi</dd>
            <dd v-else class="mt-1 font-bold">Tidak dipakai komunitas ini</dd>
          </div>
        </dl>

        <!-- Subscriber: benefit & kegiatan yang terbuka karena langganan -->
        <div v-if="auth.entitlementFor(m.communityId) && c(m.communityId)?.subscription" class="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <p class="text-sm font-bold">Benefit langgananmu</p>
            <ul class="mt-2 space-y-2">
              <li v-for="p in c(m.communityId)!.subscription!.perks" :key="p.title" class="flex gap-2 text-sm">
                <Icon name="lucide:lock-open" class="mt-0.5 h-4 w-4 shrink-0" :class="[ui.accentText]" /><span>{{ p.title }} <BaseTag v-if="!p.confirmed" tone="muted">Konsep</BaseTag></span>
              </li>
            </ul>
          </div>
          <div>
            <p class="text-sm font-bold">Kegiatan khusus subscriber</p>
            <ul class="mt-2 space-y-2">
              <li v-for="e in subscriberEvents(m.communityId)" :key="e.id" class="text-sm">
                <NuxtLink :to="eventHref(e)" :target="eventTarget(e)" :class="ui.link">{{ e.title }}</NuxtLink>
                <span class="block !text-xs" :class="[ui.muted]">{{ formatDate(e.startsAt, 'EEEE, d MMM') }} · {{ e.location }}</span>
              </li>
              <li v-if="!subscriberEvents(m.communityId).length" :class="ui.muted">Belum ada jadwal.</li>
            </ul>
          </div>
        </div>

        <div class="mt-5 flex flex-wrap gap-2">
          <BaseAction v-if="c(m.communityId)?.progression && m.status !== 'applicant'" :to="to('/account/passports')" variant="secondary" size="sm">Passport</BaseAction>
          <BaseAction :to="to('/account/rewards')" variant="secondary" size="sm">Reward</BaseAction>
          <BaseAction v-if="c(m.communityId)?.subscription && !auth.entitlementFor(m.communityId)" :to="to(`/communities/${c(m.communityId)?.slug}/membership#langganan`)" variant="text" size="sm">Lihat langganan (simulasi)</BaseAction>
          <BaseAction v-if="auth.entitlementFor(m.communityId)" variant="text" size="sm" @click="cancel(m.communityId)">Hentikan langganan (simulasi)</BaseAction>
        </div>
      </article>
    </div>
    <BaseEmpty v-else class="mt-6" title="Belum ada membership" body="Gabung komunitas pertama dengan akun ini." icon="lucide:id-card">
      <BaseAction :to="to(communitiesPath)">Temukan komunitas</BaseAction>
    </BaseEmpty>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Membership saya' })
const { ui, to } = useConcept()
const auth = useAuthStore()
const { show } = useToast()
const { communityById, upcomingEvents, eventHref, eventTarget, communitiesPath } = useCatalog()

const c = (id: string) => communityById(id)
const card = 'rounded-2xl border border-kl-ink/10 bg-white'
const cell = 'p-4 bg-white'
const subscriberEvents = (communityId: string) => upcomingEvents.filter(e => e.communityId === communityId && e.access.includes('subscribers-only'))

function cancel(communityId: string) {
  auth.cancelSubscription(communityId)
  show('Langganan dihentikan (simulasi). Keanggotaan dan milestone tidak berubah.', 'info')
}
</script>
