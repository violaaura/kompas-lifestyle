<template>
  <div class="space-y-6">
    <!-- Sapaan -->
    <section class="relative overflow-hidden p-6 md:p-8 kl-mesh-deep rounded-2xl text-white">
      <p class="font-grotesk text-sm text-white/70">{{ greeting }}</p>
      <h1 class="mt-1 font-grotesk text-4xl font-bold tracking-[-0.03em] md:text-5xl">Halo, {{ auth.user?.name }}!</h1>
      <p class="mt-2 max-w-lg text-white/80">
        <template v-if="auth.memberships.length">Kamu tergabung di {{ auth.memberships.length }} komunitas dan punya {{ upcoming.length }} kegiatan mendatang.</template>
        <template v-else>Akunmu siap. Yuk, temukan komunitas pertamamu.</template>
      </p>
      <ul class="mt-4 flex flex-wrap gap-2 text-xs font-bold">
        <li class="rounded-full bg-white/15 px-3 py-1">Akun SIRKEL</li>
        <li v-for="m in auth.memberships" :key="m.communityId" class="rounded-full bg-white/15 px-3 py-1">{{ communityById(m.communityId)?.shortName }}: {{ m.statusLabel }}<template v-if="auth.isSubscriber(m.communityId)"> · Subscriber (simulasi)</template></li>
      </ul>
      <div class="mt-5 flex flex-wrap gap-2">
        <BaseAction :to="to(communitiesPath)" variant="inverse" size="sm">Jelajahi komunitas</BaseAction>
        <BaseAction :to="to('/events')" variant="on-dark" size="sm">Cari event</BaseAction>
      </div>
    </section>

    <div class="grid gap-6 xl:grid-cols-2">
      <!-- Komunitas saya -->
      <section :class="card">
        <div class="flex items-center justify-between">
          <h2 :class="ui.h3">Komunitas saya</h2>
          <NuxtLink :to="to('/account/memberships')" class="text-sm" :class="[ui.link]">Status & langganan</NuxtLink>
        </div>
        <ul v-if="auth.memberships.length" class="mt-4 space-y-3">
          <li v-for="m in auth.memberships" :key="m.communityId">
            <NuxtLink :to="to(`/communities/${communityById(m.communityId)?.slug}`)" class="flex items-center gap-3 p-2 hover:bg-kl-ink/5">
              <div class="h-12 w-12 shrink-0 overflow-hidden border border-kl-ink/15"><BasePhoto :photo="communityById(m.communityId)!.cover" :width="96" :height="96" /></div>
              <div class="min-w-0 flex-1">
                <p class="truncate font-bold">{{ communityById(m.communityId)?.name }}</p>
                <p :class="ui.muted">{{ m.statusLabel }}<template v-if="auth.isSubscriber(m.communityId)"> · Subscriber</template></p>
              </div>
              <Icon name="lucide:chevron-right" class="h-4 w-4 opacity-50" />
            </NuxtLink>
          </li>
        </ul>
        <BaseEmpty v-else class="mt-4" title="Belum ada komunitas" icon="lucide:users">
          <BaseAction :to="to(communitiesPath)" size="sm">Cari komunitas</BaseAction>
        </BaseEmpty>
      </section>

      <!-- Ringkasan membership BRC -->
      <section :class="card">
        <div class="flex items-center justify-between">
          <h2 :class="ui.h3">Ringkasan membership</h2>
          <NuxtLink :to="to('/account/passports')" class="text-sm" :class="[ui.link]">Passport</NuxtLink>
        </div>
        <template v-if="brc && brc.status !== 'applicant'">
          <div class="mt-4 flex items-end justify-between">
            <div>
              <p :class="ui.muted">Blueprint Running Crew</p>
              <p class="mt-1 text-lg font-bold">{{ brc.statusLabel }}</p>
            </div>
            <p class="text-4xl font-bold" :class="[ui.accentText]">{{ Math.min(verified, 3) }}<span class="text-lg opacity-50">/3</span></p>
          </div>
          <div class="mt-3 grid grid-cols-3 gap-1.5">
            <span v-for="n in 3" :key="n" class="h-2" :class="[n <= verified ? 'bg-brc-cobalt' : 'bg-kl-ink/15']" />
          </div>
          <p class="mt-3" :class="[ui.muted]">{{ verified >= 3 ? 'Active Member tercapai — jersey menunggu verifikasi.' : `${3 - verified} Monthly Run terverifikasi lagi menuju Active Member.` }}</p>
        </template>
        <p v-else-if="brc" class="mt-4" :class="[ui.body]">Aplikasi BRC-mu sedang dikurasi. Passport aktif setelah run pertama.</p>
        <p v-else class="mt-4" :class="[ui.body]">Progres milestone muncul di sini saat kamu bergabung dengan komunitas yang memakainya, seperti BRC.</p>
      </section>
    </div>

    <!-- Kegiatan mendatang -->
    <section :class="card">
      <div class="flex items-center justify-between">
        <h2 :class="ui.h3">Kegiatan mendatang</h2>
        <NuxtLink :to="to('/account/activities')" class="text-sm" :class="[ui.link]">Semua aktivitas</NuxtLink>
      </div>
      <ul v-if="upcoming.length" class="mt-2">
        <AccountRegistrationRow v-for="r in upcoming" :key="r.eventId" :registration="r" />
      </ul>
      <BaseEmpty v-else class="mt-4" title="Belum ada registrasi" body="Daftar ke event dari halaman komunitas atau Events." icon="lucide:calendar-plus">
        <BaseAction :to="to('/events')" size="sm">Lihat event</BaseAction>
      </BaseEmpty>
    </section>

    <div class="grid gap-6 xl:grid-cols-2">
      <!-- Partisipasi terakhir -->
      <section :class="card">
        <h2 :class="ui.h3">Partisipasi terakhir</h2>
        <ul v-if="recent.length" class="mt-4 space-y-3">
          <li v-for="a in recent" :key="a.eventId" class="flex items-center justify-between gap-3 text-sm">
            <span class="min-w-0 truncate"><strong>{{ eventById(a.eventId)?.title }}</strong></span>
            <span class="shrink-0" :class="[ui.muted]">{{ formatDate(a.date, 'd MMM') }}</span>
          </li>
        </ul>
        <p v-else class="mt-4" :class="[ui.muted]">Belum ada kehadiran tercatat.</p>
      </section>

      <!-- Rewards preview -->
      <section :class="card">
        <div class="flex items-center justify-between">
          <h2 :class="ui.h3">Rewards</h2>
          <NuxtLink :to="to('/account/rewards')" class="text-sm" :class="[ui.link]">Lihat semua</NuxtLink>
        </div>
        <ul class="mt-4 space-y-3">
          <li v-for="r in rewardsPreview" :key="r.id" class="flex items-center gap-3 text-sm">
            <Icon :name="unlocked(r) ? 'lucide:lock-open' : 'lucide:lock'" class="h-4 w-4 shrink-0" :class="[unlocked(r) ? ui.accentText : 'opacity-40']" />
            <span class="flex-1">{{ r.title }}</span>
            <span :class="ui.muted">{{ r.threshold ? `${Math.min(verified, r.threshold)}/${r.threshold}` : 'Konsep' }}</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Reward } from '~/types/lifestyle'

useHead({ title: 'Dashboard' })
const { ui, to } = useConcept()
const auth = useAuthStore()
const { communityById, eventById, rewards, isUpcoming, communitiesPath } = useCatalog()

const card = 'rounded-2xl border border-kl-ink/10 bg-white p-5 md:p-6'
const hour = new Date().getHours()
const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam'

const brc = computed(() => auth.membershipFor('brc'))
const verified = computed(() => auth.verifiedCount('brc'))
const upcoming = computed(() => auth.registrations.filter((r) => {
  const e = eventById(r.eventId)
  return e && isUpcoming(e)
}))
const recent = computed(() => [...auth.attendance].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4))
const rewardsPreview = computed(() => (brc.value ? rewards.filter(r => r.communityId === 'brc').slice(0, 4) : []))
const unlocked = (r: Reward) => r.threshold !== null && verified.value >= r.threshold
</script>
