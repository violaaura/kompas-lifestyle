<template>
  <div class="space-y-6">
    <h1 :class="ui.h2">Profil & pengaturan</h1>

    <form :class="card" novalidate @submit.prevent="save">
      <p :class="ui.h3">Informasi pribadi</p>
      <div class="mt-5 grid gap-5 md:grid-cols-2">
        <div>
          <label for="p-name" :class="ui.label">Nama</label>
          <input id="p-name" v-model="name" type="text" :class="ui.input">
          <p v-if="nameError" class="mt-1 text-xs text-red-40">{{ nameError }}</p>
        </div>
        <div>
          <label for="p-email" :class="ui.label">Email</label>
          <input id="p-email" :value="auth.user?.email" type="email" disabled class="cursor-not-allowed opacity-60" :class="[ui.input]">
          <p class="mt-1 text-xs" :class="[ui.muted]">Email tidak bisa diubah di prototipe.</p>
        </div>
        <div>
          <label for="p-city" :class="ui.label">Kota</label>
          <input id="p-city" v-model="city" type="text" :class="ui.input">
        </div>
        <div>
          <label for="p-ig" :class="ui.label">Instagram</label>
          <input id="p-ig" v-model="instagram" type="text" :class="ui.input" placeholder="@username">
        </div>
      </div>
      <div class="mt-6 flex items-center gap-3">
        <BaseAction submit :disabled="!dirty">Simpan perubahan</BaseAction>
        <span v-if="!dirty" :class="ui.muted">Tidak ada perubahan</span>
      </div>
    </form>

    <section :class="card">
      <p :class="ui.h3">Membership komunitas</p>
      <ul class="mt-4 divide-y divide-kl-ink/20">
        <li v-for="m in auth.memberships" :key="m.communityId" class="flex items-center justify-between gap-3 py-3 text-sm">
          <span class="font-bold">{{ communityById(m.communityId)?.name }}</span>
          <BaseTag tone="neutral">{{ m.statusLabel }}</BaseTag>
        </li>
        <li v-if="!auth.memberships.length" class="py-3" :class="[ui.muted]">Belum ada membership.</li>
      </ul>
    </section>

    <section :class="card">
      <p :class="ui.h3">Notifikasi</p>
      <ul class="mt-4 space-y-4">
        <li v-for="n in notifs" :key="n.key" class="flex items-center justify-between gap-4">
          <div>
            <p class="font-bold">{{ n.label }}</p>
            <p :class="ui.muted">{{ n.body }}</p>
          </div>
          <button
            type="button"
            role="switch"
            :aria-checked="auth.user?.notifications[n.key]"
            :aria-label="n.label"
            class="relative h-6 w-11 shrink-0 rounded-full transition-colors" :class="[auth.user?.notifications[n.key] ? 'bg-kl-cobalt' : 'bg-kl-ink/25']"
            @click="auth.toggleNotification(n.key)"
          >
            <span class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all" :class="[auth.user?.notifications[n.key] ? 'left-[22px]' : 'left-0.5']" />
          </button>
        </li>
      </ul>
    </section>

    <section class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" :class="[card]">
      <div>
        <p :class="ui.h3">Akun</p>
        <p :class="ui.muted">Bergabung sejak {{ auth.user ? formatDate(auth.user.joinedAt) : '-' }}</p>
      </div>
      <div class="flex gap-2">
        <BaseAction variant="secondary" size="sm" @click="auth.resetDemo(); syncForm(); show('Data demo dikembalikan', 'info')">Reset data demo</BaseAction>
        <BaseAction size="sm" @click="logout">Keluar</BaseAction>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { UserAccount } from '~/types/lifestyle'

useHead({ title: 'Profil' })
const { ui, to } = useConcept()
const auth = useAuthStore()
const { show } = useToast()
const { communityById } = useCatalog()
const card = 'rounded-2xl border border-kl-ink/10 bg-white p-5 md:p-6'

const name = ref('')
const city = ref('')
const instagram = ref('')
const nameError = ref('')
function syncForm() {
  name.value = auth.user?.name ?? ''
  city.value = auth.user?.city ?? ''
  instagram.value = auth.user?.instagram ?? ''
}
syncForm()
const dirty = computed(() => name.value !== auth.user?.name || city.value !== auth.user?.city || instagram.value !== auth.user?.instagram)

function save() {
  nameError.value = name.value.trim() ? '' : 'Nama tidak boleh kosong.'
  if (nameError.value)
    return
  auth.updateProfile({ name: name.value.trim(), city: city.value.trim(), instagram: instagram.value.trim() })
  show('Profil disimpan')
}

const notifs: { key: keyof UserAccount['notifications'], label: string, body: string }[] = [
  { key: 'events', label: 'Pengingat event', body: 'Kabar registrasi dan jadwal event yang kamu ikuti.' },
  { key: 'community', label: 'Kabar komunitas', body: 'Update dari komunitas yang kamu ikuti.' },
  { key: 'partner', label: 'Info partner', body: 'Penawaran dan perk dari partner.' },
]

function logout() {
  auth.signOut()
  show('Kamu sudah keluar', 'info')
  navigateTo(to())
}
</script>
