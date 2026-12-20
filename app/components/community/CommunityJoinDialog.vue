<template>
  <BaseDialog :open="open" :title="`Gabung ${community.shortName}`" @close="close">
    <!-- 1. Belum masuk -->
    <div v-if="!auth.isSignedIn" class="space-y-4">
      <p :class="ui.body">Satu akun SIRKEL bisa dipakai untuk semua komunitas. Masuk atau buat akun dulu, lalu lanjutkan bergabung.</p>
      <div class="flex flex-col gap-2 sm:flex-row">
        <BaseAction :to="loginLink('register')" block @click="close">Buat akun</BaseAction>
        <BaseAction :to="loginLink('login')" variant="secondary" block @click="close">Masuk</BaseAction>
      </div>
    </div>

    <!-- 2. Sudah punya membership -->
    <div v-else-if="membership && step !== 'done'" class="space-y-4">
      <div class="flex items-center gap-3 p-4 rounded-2xl border border-kl-ink/10 bg-kl-tint">
        <Icon name="lucide:badge-check" class="h-6 w-6 shrink-0" />
        <div>
          <p class="font-bold">Kamu sudah tergabung</p>
          <p class="text-sm">Status: {{ membership.statusLabel }} · sejak {{ formatDate(membership.since) }}</p>
        </div>
      </div>
      <BaseAction :to="to('/account/communities')" block @click="close">Lihat di akun saya</BaseAction>
    </div>

    <!-- 3. Selesai -->
    <div v-else-if="step === 'done'" class="space-y-4 text-center">
      <span class="mx-auto grid h-14 w-14 place-items-center rounded-full border border-kl-ink/20 bg-kl-tint">
        <Icon name="lucide:check" class="h-7 w-7" />
      </span>
      <p :class="ui.h3">{{ isCurated ? 'Aplikasi terkirim!' : `Selamat datang di ${community.shortName}!` }}</p>
      <p :class="ui.body">
        <template v-if="isCurated">Status kamu sekarang <strong>Pendaftar · menunggu kurasi</strong>. Tim BRC meninjau aktivitas lari atau ceritamu. Pendaftaran tidak otomatis menjamin terpilih di setiap Monthly Run.</template>
        <template v-else>{{ community.shortName }} sudah tersimpan di akunmu. Kamu akan dapat kabar kegiatan berikutnya.</template>
      </p>
      <div class="flex flex-col gap-2 sm:flex-row sm:justify-center">
        <BaseAction :to="to('/account/communities')" @click="close">Lihat status di akun</BaseAction>
        <BaseAction :to="to(`/communities/${community.slug}/activities`)" variant="secondary" @click="close">Lihat event</BaseAction>
      </div>
    </div>

    <!-- 4. Form -->
    <form v-else class="space-y-5" novalidate @submit.prevent="submit">
      <p :class="ui.body">{{ community.join.mechanism }}</p>

      <div v-if="isCurated">
        <label :for="`why-${community.id}`" :class="ui.label">Kenapa kamu ingin berlari? <span class="text-red-40">*</span></label>
        <textarea
          :id="`why-${community.id}`"
          v-model="why"
          rows="4"
          class="resize-none" :class="[ui.input, errors.why ? 'border-red-40' : '']"
          placeholder="I run because…"
          :aria-invalid="!!errors.why"
        />
        <p class="mt-1 text-xs" :class="[errors.why ? 'text-red-40' : ui.muted]">{{ errors.why || 'Ceritamu adalah salah satu jalan masuk. Minimal 20 karakter.' }}</p>
      </div>

      <div v-if="isCurated">
        <label :for="`ig-${community.id}`" :class="ui.label">Instagram (opsional)</label>
        <input :id="`ig-${community.id}`" v-model="instagram" type="text" :class="ui.input" placeholder="@username">
      </div>

      <label class="flex items-start gap-3 text-sm">
        <input v-model="agree" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-kl-cobalt">
        <span>
          Saya sudah membaca dan setuju dengan
          <NuxtLink :to="to(`/communities/${community.slug}/about`)" :class="ui.link" @click="close">panduan komunitas</NuxtLink>.
        </span>
      </label>
      <p v-if="errors.agree" class="-mt-3 text-xs text-red-40">{{ errors.agree }}</p>

      <div class="p-3 text-xs border border-kl-ink/20 text-kl-ink/70">
        <Icon name="lucide:info" class="mr-1 inline h-3.5 w-3.5" />{{ community.join.pricingNote }}
      </div>

      <BaseAction submit block size="lg">{{ isCurated ? 'Kirim aplikasi' : 'Gabung sekarang' }}</BaseAction>
    </form>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { Community } from '~/types/lifestyle'

interface Props {
  community: Community
  open: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()
const { ui, to } = useConcept()
const auth = useAuthStore()
const route = useRoute()
const { show } = useToast()

const isCurated = computed(() => props.community.id === 'brc')
const membership = computed(() => auth.membershipFor(props.community.id))
const step = ref<'form' | 'done'>('form')
const why = ref('')
const instagram = ref('')
const agree = ref(false)
const errors = reactive<{ why: string, agree: string }>({ why: '', agree: '' })

watch(() => props.open, (v) => {
  if (v) {
    step.value = 'form'
    errors.why = ''
    errors.agree = ''
  }
})

// Simpan niat: setelah login/daftar, pengguna kembali ke komunitas ini dan form gabung terbuka lagi
function loginLink(mode: 'login' | 'register') {
  const back = `${route.path}?join=${props.community.id}`
  return to(`/login?mode=${mode}&intent=join&redirect=${encodeURIComponent(back)}`)
}

function submit() {
  errors.why = isCurated.value && why.value.trim().length < 20 ? 'Ceritakan sedikit lebih panjang (minimal 20 karakter).' : ''
  errors.agree = agree.value ? '' : 'Centang dulu persetujuan panduan komunitas.'
  if (errors.why || errors.agree)
    return
  auth.joinCommunity(props.community.id, why.value.trim() || undefined)
  if (instagram.value)
    auth.updateProfile({ instagram: instagram.value })
  step.value = 'done'
  show(isCurated.value ? 'Aplikasi BRC terkirim' : `Kamu bergabung dengan ${props.community.shortName}`)
}

function close() {
  emit('close')
}
</script>
