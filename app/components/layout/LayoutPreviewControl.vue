<template>
  <!--
    Kontrol pratinjau (bukan navigasi produk): status pengguna Tamu / Login / Member.
    Data akun contoh deterministik (data/demoAccount.ts) — status yang sama selalu menghasilkan tampilan yang sama.
  -->
  <div class="relative">
    <button
      type="button"
      class="flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-bold text-white/80 hover:bg-white/15 hover:text-white"
      :aria-expanded="open"
      aria-controls="preview-panel"
      @click="open = !open"
    >
      <Icon name="lucide:sliders-horizontal" class="h-4 w-4" />
      <span>{{ statuses.find(u => u.id === shownStatus)?.label }}</span>
    </button>

    <!-- Teleport: dock memakai backdrop-blur, yang mengurung elemen fixed di dalamnya -->
    <Teleport to="body">
      <div v-if="open" id="preview-panel" class="fixed inset-x-4 bottom-36 z-[60] rounded-2xl md:inset-x-auto md:bottom-20 md:left-6 md:w-[320px] bg-black/95 p-4 text-white shadow-2xl" role="dialog" aria-label="Kontrol pratinjau status pengguna">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-sm font-bold">Pratinjau status</p>
            <p class="mt-0.5 text-[11px] leading-snug text-white/60">Tidak tampil di produk.</p>
          </div>
          <button type="button" class="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15" aria-label="Tutup" @click="open = false"><Icon name="lucide:x" class="h-4 w-4" /></button>
        </div>


        <fieldset class="mt-4">
          <legend class="text-[11px] font-bold uppercase tracking-[0.12em] text-white/50">Status pengguna</legend>
          <div class="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1">
            <button v-for="u in statuses" :key="u.id" type="button" :aria-pressed="shownStatus === u.id" :class="segClass(shownStatus === u.id)" @click="setStatus(u.id)">
              {{ u.label }}
            </button>
          </div>
        </fieldset>

        <p class="mt-4 rounded-lg bg-white/10 p-2.5 text-[11px] leading-snug text-white/75">{{ summary }}</p>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
type ShownStatus = 'guest' | 'login' | 'member'

const auth = useAuthStore()
const route = useRoute()
const { show } = useToast()
const open = ref(false)
watch(() => route.fullPath, () => { open.value = false })
onKeyStroke('Escape', () => { open.value = false })

const statuses: { id: ShownStatus, label: string }[] = [
  { id: 'guest', label: 'Tamu' },
  { id: 'login', label: 'Login' },
  { id: 'member', label: 'Member' },
]

const shownStatus = computed<ShownStatus>(() => {
  if (!auth.isSignedIn)
    return 'guest'
  return auth.memberships.length ? 'member' : 'login'
})
const summary = computed(() => ({
  guest: 'Belum masuk.',
  login: 'Sudah masuk, belum jadi member komunitas.',
  member: 'Member BRC (2/3 run terverifikasi).',
}[shownStatus.value]))

function segClass(active: boolean) {
  return ['rounded-lg px-2 py-1.5 text-xs font-bold transition-colors', active ? 'bg-white text-black' : 'text-white/75 hover:bg-white/10']
}

function setStatus(s: ShownStatus) {
  if (s === 'guest')
    auth.signOut()
  else if (s === 'login')
    auth.signInAccountOnly()
  else
    auth.signInDemo()
  show({ guest: 'Status: Tamu', login: 'Status: Login (belum member)', member: 'Status: Member BRC' }[s], 'info')
}
</script>
