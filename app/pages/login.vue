<template>
  <div class="grid min-h-[calc(100vh-72px)] lg:grid-cols-2">
    <!-- Visual -->
    <div class="relative hidden overflow-hidden lg:block border-r border-kl-ink/10">
      <BasePhoto :photo="mode === 'register' ? photos.cafeFour : photos.runRiver" :width="900" :height="1000" eager />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div class="absolute inset-x-0 bottom-0 p-10 text-white">
        <p class="font-grotesk text-5xl font-bold leading-[0.95] tracking-[-0.03em]">Satu akun.<br>Semua komunitasmu.</p>
        <p class="mt-3 max-w-md text-white/85">Status, kehadiran, passport, dan reward dari tiap komunitas tersimpan rapi di satu tempat.</p>
      </div>
    </div>

    <!-- Form -->
    <div class="flex items-center justify-center px-4 py-12 md:px-8">
      <div class="w-full max-w-md p-6 md:p-8 rounded-2xl border border-kl-ink/10 bg-white shadow-[0_12px_32px_rgba(20,20,20,0.08)]">
        <div class="mb-6 grid grid-cols-2 p-1 rounded-full border border-kl-ink/20" role="tablist">
          <button
            v-for="m in (['login', 'register'] as const)"
            :key="m"
            type="button"
            role="tab"
            :aria-selected="mode === m"
            class="py-2 text-sm rounded-full font-grotesk font-semibold" :class="[mode === m ? 'bg-kl-ink text-kl-paper' : '']"
            @click="setMode(m)"
          >
            {{ m === 'login' ? 'Masuk' : 'Daftar' }}
          </button>
        </div>

        <p v-if="intentNote" class="mb-4 flex items-start gap-2 p-3 text-sm rounded-xl bg-kl-tint">
          <Icon name="lucide:corner-down-right" class="mt-0.5 h-4 w-4 shrink-0" />{{ intentNote }}
        </p>
        <h1 :class="ui.h2">{{ mode === 'login' ? 'Selamat datang lagi' : 'Buat akun SIRKEL' }}</h1>
        <p class="mt-2" :class="[ui.muted]">{{ mode === 'login' ? 'Masuk untuk lihat komunitas, aktivitas, dan passport-mu.' : 'Gratis. Satu akun untuk semua komunitas.' }}</p>

        <div class="my-6 flex items-center gap-3 text-xs" :class="[ui.muted]"><span class="h-px flex-1 bg-current opacity-30" />atau pakai email<span class="h-px flex-1 bg-current opacity-30" /></div>

        <form class="space-y-4" novalidate @submit.prevent="submit">
          <div v-if="mode === 'register'">
            <label for="f-name" :class="ui.label">Nama</label>
            <input id="f-name" v-model="name" type="text" autocomplete="name" :class="ui.input" placeholder="Nama panggilan juga boleh">
            <p v-if="errors.name" class="mt-1 text-xs text-red-40">{{ errors.name }}</p>
          </div>
          <div>
            <label for="f-email" :class="ui.label">Email</label>
            <input id="f-email" v-model="email" type="email" autocomplete="email" :class="ui.input" placeholder="kamu@email.com">
            <p v-if="errors.email" class="mt-1 text-xs text-red-40">{{ errors.email }}</p>
          </div>
          <div v-if="mode === 'register'">
            <label for="f-city" :class="ui.label">Kota</label>
            <input id="f-city" v-model="city" type="text" autocomplete="address-level2" :class="ui.input" placeholder="Jakarta">
          </div>
          <div>
            <label for="f-pass" :class="ui.label">Kata sandi</label>
            <div class="relative">
              <input id="f-pass" v-model="password" :type="showPass ? 'text' : 'password'" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" class="pr-10" :class="[ui.input]" placeholder="Minimal 8 karakter">
              <button type="button" class="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center opacity-60 hover:opacity-100" :aria-label="showPass ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'" @click="showPass = !showPass">
                <Icon :name="showPass ? 'lucide:eye-off' : 'lucide:eye'" class="h-4 w-4" />
              </button>
            </div>
            <p v-if="errors.password" class="mt-1 text-xs text-red-40">{{ errors.password }}</p>
          </div>
          <label v-if="mode === 'register'" class="flex items-start gap-3 text-sm">
            <input v-model="agree" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-kl-cobalt">
            <span>Saya setuju dengan syarat penggunaan dan kebijakan privasi (dokumen menyusul).</span>
          </label>
          <p v-if="errors.agree" class="-mt-2 text-xs text-red-40">{{ errors.agree }}</p>

          <BaseAction submit block size="lg">{{ mode === 'login' ? 'Masuk' : 'Buat akun' }}</BaseAction>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { photos } from '~/data/photos'

// Layout layar-penuh (panel foto menyentuh footer): tanpa jarak 200px dari layout
definePageMeta({ flushFooter: true })
const { ui, to } = useConcept()
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const { show } = useToast()

// Pengguna datang dari aksi tertentu: beri tahu bahwa aksinya akan dilanjutkan, bukan diulang
const intentNote = computed(() => ({
  join: 'Setelah masuk, kamu langsung kembali ke form gabung komunitas.',
  rsvp: 'Setelah masuk, kamu langsung kembali ke form daftar event.',
}[String(route.query.intent ?? '')] ?? ''))

const mode = ref<'login' | 'register'>(route.query.mode === 'register' ? 'register' : 'login')
useHead(() => ({ title: mode.value === 'login' ? 'Masuk' : 'Daftar' }))

const name = ref('')
const email = ref('')
const city = ref('')
const password = ref('')
const agree = ref(false)
const showPass = ref(false)
const errors = reactive({ name: '', email: '', password: '', agree: '' })

const redirect = computed(() => {
  const r = typeof route.query.redirect === 'string' ? route.query.redirect : ''
  return r.startsWith('/') && !r.startsWith('//') ? r : to('/account')
})

function setMode(m: 'login' | 'register') {
  mode.value = m
  router.replace({ query: { ...route.query, mode: m } })
}

function submit() {
  errors.name = mode.value === 'register' && !name.value.trim() ? 'Isi namamu.' : ''
  errors.email = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Format email belum benar.'
  errors.password = password.value.length >= 8 ? '' : 'Kata sandi minimal 8 karakter.'
  errors.agree = mode.value === 'register' && !agree.value ? 'Centang persetujuan dulu.' : ''
  if (Object.values(errors).some(Boolean))
    return
  if (mode.value === 'register') {
    auth.registerAccount(name.value.trim(), email.value.trim(), city.value.trim() || 'Jakarta')
    show('Akun dibuat. Selamat datang!')
  }
  else {
    auth.signInDemo()
    show('Berhasil masuk')
  }
  navigateTo(redirect.value)
}

if (auth.isSignedIn && !route.query.redirect)
  navigateTo(to('/account'), { replace: true })
</script>
