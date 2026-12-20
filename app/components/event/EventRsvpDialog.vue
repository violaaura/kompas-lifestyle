<template>
  <BaseDialog :open="open" :title="done ? 'Beres!' : `Daftar: ${event.title}`" @close="emit('close')">
    <!-- Belum masuk -->
    <div v-if="!auth.isSignedIn" class="space-y-4">
      <p :class="ui.body">Masuk dengan akun SIRKEL untuk mendaftar. Satu akun dipakai di semua komunitas.</p>
      <div class="flex flex-col gap-2 sm:flex-row">
        <BaseAction :to="loginLink('login')" block @click="emit('close')">Masuk</BaseAction>
        <BaseAction :to="loginLink('register')" variant="secondary" block @click="emit('close')">Buat akun</BaseAction>
      </div>
    </div>

    <!-- Khusus subscriber (simulasi), belum berlangganan di komunitas ini -->
    <div v-else-if="needsSubscription && !isSubscriber" class="space-y-4">
      <p :class="ui.body">Sesi ini khusus subscriber {{ community?.shortName }} (simulasi akses). Langganan berlaku per komunitas{{ membership ? '' : `, dan butuh keanggotaan ${ community?.shortName } dulu` }}.</p>
      <BaseAction :to="to(`/communities/${community?.slug}/membership#langganan`)" block @click="emit('close')">Lihat langganan {{ community?.shortName }}</BaseAction>
    </div>

    <!-- Khusus member, belum member -->
    <div v-else-if="needsMembership && !isMember" class="space-y-4">
      <p :class="ui.body">Event ini khusus member {{ community?.shortName }}. Gabung komunitasnya dulu, ya.</p>
      <BaseAction :to="to(`/communities/${community?.slug}/membership`)" block @click="emit('close')">Cara gabung {{ community?.shortName }}</BaseAction>
    </div>

    <!-- Selesai -->
    <div v-else-if="done" class="space-y-4 text-center">
      <span class="mx-auto grid h-14 w-14 place-items-center rounded-full rounded-2xl border border-kl-ink/10 bg-kl-tint">
        <Icon :name="resultIcon" class="h-7 w-7" />
      </span>
      <p :class="ui.h3">{{ resultTitle }}</p>
      <p :class="ui.body">{{ resultBody }}</p>
      <div class="flex flex-col gap-2 sm:flex-row sm:justify-center">
        <BaseAction :to="to('/account/activities')" @click="emit('close')">Lihat di aktivitas saya</BaseAction>
        <BaseAction variant="secondary" @click="emit('close')">Tutup</BaseAction>
      </div>
    </div>

    <!-- Form -->
    <form v-else class="space-y-5" novalidate @submit.prevent="submit">
      <div class="flex gap-3 p-3 text-sm border border-kl-ink/30">
        <Icon name="lucide:calendar" class="mt-0.5 h-4 w-4 shrink-0" :class="[ui.accentText]" />
        <div>
          <p class="font-bold">{{ formatDate(event.startsAt, 'EEEE, d MMMM yyyy') }}</p>
          <p :class="ui.muted">{{ event.timeLabel }} · {{ event.location }}</p>
        </div>
      </div>

      <!-- BRC Monthly Run: pilih jalur -->
      <fieldset v-if="event.registration.mode === 'curated'" class="space-y-2">
        <legend :class="ui.label">Jalur registrasi</legend>
        <label
          v-for="p in paths"
          :key="p.id"
          class="flex cursor-pointer items-start gap-3 p-4 transition-colors border-2" :class="[
            path === p.id ? 'border-kl-ink bg-kl-tint' : 'border-kl-ink/25',
            p.disabled ? 'cursor-not-allowed opacity-50' : '',
          ]"
        >
          <input v-model="path" type="radio" name="path" :value="p.id" :disabled="p.disabled" class="mt-1 accent-kl-ink">
          <span>
            <span class="block font-bold">{{ p.title }}</span>
            <span class="block" :class="[ui.muted]">{{ p.body }}</span>
          </span>
        </label>
      </fieldset>

      <div v-if="event.registration.mode === 'curated' && path === 'general'">
        <label for="rsvp-why" :class="ui.label">Ceritakan aktivitas larimu atau kenapa ingin berlari <span class="text-red-40">*</span></label>
        <textarea id="rsvp-why" v-model="why" rows="3" class="resize-none" :class="[ui.input]" placeholder="Contoh: rutin 5K tiap akhir pekan…" />
        <p v-if="errors.why" class="mt-1 text-xs text-red-40">{{ errors.why }}</p>
      </div>

      <label class="flex items-start gap-3 text-sm">
        <input v-model="agree" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-kl-cobalt">
        <span>Saya hanya mendaftar jika benar-benar berniat hadir, dan akan mengabari penyelenggara bila batal.</span>
      </label>
      <p v-if="errors.agree" class="-mt-3 text-xs text-red-40">{{ errors.agree }}</p>

      <p v-if="event.access.includes('paid')" class="p-3 text-xs border border-kl-ink/15 bg-kl-sand">
        Event berbayar: info biaya akan diumumkan. Prototipe ini tidak memproses pembayaran.
      </p>

      <BaseAction submit block size="lg">{{ submitLabel }}</BaseAction>
    </form>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { EventItem, EventRegistration } from '~/types/lifestyle'

interface Props {
  event: EventItem
  open: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()
const { ui, to } = useConcept()
const auth = useAuthStore()
const { show } = useToast()
const { communityById, eventPath } = useCatalog()

const community = computed(() => communityById(props.event.communityId))
const membership = computed(() => (community.value ? auth.membershipFor(community.value.id) : null))
const isMember = computed(() => !!membership.value && membership.value.status !== 'applicant')
const needsMembership = computed(() => props.event.access.includes('members-only'))
const needsSubscription = computed(() => props.event.access.includes('subscribers-only'))
const isSubscriber = computed(() => (community.value ? auth.isSubscriber(community.value.id) : false))

const paths = computed(() => [
  { id: 'member', title: 'Kuota member', body: isMember.value ? 'Siapa cepat dia dapat. Kuota tidak menjamin slot.' : 'Khusus member BRC.', disabled: !isMember.value },
  { id: 'general', title: 'Registrasi umum', body: 'Dikurasi berdasarkan aktivitas lari atau ceritamu.', disabled: false },
])
const path = ref<'member' | 'general'>('general')
const why = ref('')
const agree = ref(false)
const errors = reactive({ why: '', agree: '' })
const done = ref(false)
const resultState = ref<EventRegistration['state']>('registered')

watch(() => props.open, (v) => {
  if (v) {
    done.value = false
    path.value = isMember.value ? 'member' : 'general'
    errors.why = ''
    errors.agree = ''
  }
})

const submitLabel = computed(() => (props.event.status === 'waitlist' ? 'Masuk waitlist' : props.event.registration.mode === 'curated' ? 'Kirim registrasi' : 'Konfirmasi RSVP'))

// Simpan niat: setelah login/daftar, pengguna kembali ke detail event ini dan form daftar terbuka lagi
function loginLink(mode: 'login' | 'register') {
  const back = to(`${eventPath(props.event)}?rsvp=1`)
  return to(`/login?mode=${mode}&intent=rsvp&redirect=${encodeURIComponent(back)}`)
}

function submit() {
  errors.why = props.event.registration.mode === 'curated' && path.value === 'general' && why.value.trim().length < 10 ? 'Tulis minimal 10 karakter.' : ''
  errors.agree = agree.value ? '' : 'Centang komitmen kehadiran dulu.'
  if (errors.why || errors.agree)
    return
  const state: EventRegistration['state'] = props.event.status === 'waitlist' ? 'waitlist' : props.event.registration.mode === 'curated' ? 'registered' : 'confirmed'
  const via = props.event.registration.mode === 'curated' ? (path.value === 'member' ? 'Kuota member' : 'Registrasi umum') : 'Registrasi langsung'
  auth.registerEvent(props.event.id, via, state)
  resultState.value = state
  done.value = true
  show(state === 'waitlist' ? 'Kamu masuk waitlist' : 'Registrasi tersimpan')
}

const resultIcon = computed(() => (resultState.value === 'waitlist' ? 'lucide:hourglass' : 'lucide:check'))
const resultTitle = computed(() => ({ waitlist: 'Kamu masuk waitlist', registered: 'Registrasi terkirim', confirmed: 'Sampai ketemu di sana!', cancelled: '' }[resultState.value]))
const resultBody = computed(() => {
  if (resultState.value === 'waitlist')
    return 'Kami kabari kalau ada kursi kosong.'
  if (resultState.value === 'registered')
    return path.value === 'member' ? 'Kamu mendaftar lewat kuota member. Konfirmasi slot mengikuti urutan pendaftaran — kuota tidak menjamin slot.' : 'Hasil kurasi akan diumumkan oleh BRC. Registrasi tidak otomatis menjamin terpilih.'
  return 'RSVP kamu sudah tercatat di akun.'
})
</script>
