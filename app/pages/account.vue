<template>
  <div>
    <!-- Belum masuk -->
    <div v-if="!auth.isSignedIn" class="py-20" :class="[ui.container]">
      <BaseEmpty title="Masuk dulu untuk membuka akunmu" body="Satu akun SIRKEL menyimpan semua komunitas, aktivitas, passport, dan reward-mu." icon="lucide:user-round">
        <div class="flex flex-wrap justify-center gap-2">
          <BaseAction :to="to(`/login?redirect=${encodeURIComponent(route.fullPath)}`)">Masuk</BaseAction>
          <BaseAction :to="to('/login?mode=register')" variant="secondary">Buat akun</BaseAction>
        </div>
      </BaseEmpty>
    </div>

    <div v-else class="grid gap-8 py-8 md:py-12 lg:grid-cols-12" :class="[ui.container]">
      <!-- Sidebar (desktop) / tab (mobile) -->
      <aside class="min-w-0 lg:col-span-3">
        <div class="lg:sticky lg:top-[calc(var(--kl-header)+24px)] lg:border-2 lg:border-kl-ink lg:p-4">
          <div class="mb-4 hidden items-center gap-3 lg:flex">
            <span class="grid h-11 w-11 place-items-center rounded-full text-sm font-bold bg-kl-tint text-kl-ink ring-2 ring-kl-ink">{{ initials }}</span>
            <div class="min-w-0">
              <p class="truncate font-bold">{{ auth.user?.name }}</p>
              <p class="truncate text-xs" :class="[ui.muted]">{{ auth.user?.email }}</p>
            </div>
          </div>
          <nav class="-mx-6 flex gap-1 overflow-x-auto px-6 lg:mx-0 lg:flex-col lg:px-0" aria-label="Navigasi akun">
            <NuxtLink v-for="item in nav" :key="item.path" :to="to(`/account${item.path}`)" :class="navClass(item.path)">
              <Icon :name="item.icon" class="h-4 w-4 shrink-0" />{{ item.label }}
            </NuxtLink>
          </nav>
          <div class="mt-4 hidden space-y-1 pt-4 lg:block border-t border-kl-ink/20">
            <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-50 hover:bg-kl-ink/5" @click="logout">
              <Icon name="lucide:log-out" class="h-4 w-4" />Keluar
            </button>
          </div>
        </div>
      </aside>
      <div class="min-w-0 lg:col-span-9">
        <NuxtPage />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { ui, to } = useConcept()
const auth = useAuthStore()
const route = useRoute()
const { show } = useToast()
useHead({ title: 'Akun saya' })

const nav = [
  { label: 'Ringkasan', path: '', icon: 'lucide:layout-dashboard' },
  { label: 'Komunitas saya', path: '/communities', icon: 'lucide:users' },
  { label: 'Aktivitas', path: '/activities', icon: 'lucide:calendar-check' },
  { label: 'Membership', path: '/memberships', icon: 'lucide:id-card' },
  { label: 'Passport', path: '/passports', icon: 'lucide:stamp' },
  { label: 'Reward', path: '/rewards', icon: 'lucide:gift' },
  { label: 'Profil', path: '/profile', icon: 'lucide:user-round-cog' },
]
const initials = computed(() => (auth.user?.name ?? '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())

function navClass(path: string) {
  const full = to(`/account${path}`)
  const active = path === '' ? route.path === full || route.path === `${full}/` : route.path.startsWith(full)
  return ['flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-grotesk text-sm font-medium transition-colors lg:rounded-none', active ? 'bg-kl-ink text-kl-paper' : 'border border-kl-ink/20 hover:bg-kl-ink/5 lg:border-0']
}

function logout() {
  auth.signOut()
  show('Kamu sudah keluar', 'info')
  navigateTo(to())
}
</script>
