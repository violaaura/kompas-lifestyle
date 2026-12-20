<template>
  <!-- Konfirmasi -->
  <div v-if="submitted" class="p-6 md:p-10 rounded-2xl border border-kl-ink/10 bg-white" aria-live="polite">
    <span class="grid h-14 w-14 place-items-center rounded-full rounded-2xl border border-kl-ink/10 bg-kl-tint">
      <Icon name="lucide:check" class="h-7 w-7" />
    </span>
    <p class="mt-5" :class="[ui.h2]">Terima kasih, {{ form.contact.split(' ')[0] }}!</p>
    <p class="mt-3 max-w-xl" :class="[ui.body]">
      Inquiry dari <strong>{{ form.company }}</strong> sudah kami terima. Tim {{ form.origin === 'internal' ? `SIRKEL akan berkoordinasi dengan unit bisnis${you.suffix}` : `partnership akan menghubungi${you.suffix}` }} melalui {{ form.email }}.
    </p>
    <dl class="mt-6 grid gap-4 p-5 text-sm sm:grid-cols-2 border border-kl-ink/30">
      <div><dt :class="ui.muted">Nomor referensi</dt><dd class="font-bold">{{ refNo }}</dd></div>
      <div><dt :class="ui.muted">Jalur</dt><dd class="font-bold">{{ form.origin === 'internal' ? 'Unit bisnis internal Kompas' : 'Partner eksternal' }}</dd></div>
    </dl>
    <div class="mt-6 flex flex-wrap gap-3">
      <BaseAction variant="secondary" @click="reset">Kirim inquiry lain</BaseAction>
      <BaseAction :to="to('/communities')" variant="text">Lihat komunitas</BaseAction>
    </div>
  </div>

  <!-- Form -->
  <form v-else class="w-full max-w-[480px]" novalidate aria-labelledby="inquiry-title" @submit.prevent="submit">
    <!-- Judul form 28px; tabindex -1 supaya bisa menerima fokus dari tombol melayang (HP) -->
    <h2 id="inquiry-title" tabindex="-1" class="mb-6 font-grotesk text-[28px] font-extrabold leading-[1.05] tracking-[-0.04em] text-kl-ink focus:outline-none">Kirim inquiry</h2>
    <fieldset>
      <legend :class="ui.label">{{ you.Subject }} mewakili</legend>
      <div class="grid gap-3 sm:grid-cols-2">
        <label
          v-for="o in origins"
          :key="o.id"
          class="flex cursor-pointer items-start gap-3 p-4 transition-colors rounded-2xl border" :class="[
            form.origin === o.id ? 'border-ls-cobalt bg-ls-cobalt/[0.06]' : 'border-kl-ink/15 hover:border-ls-cobalt/50',
          ]"
        >
          <input v-model="form.origin" type="radio" name="origin" :value="o.id" class="mt-1 accent-ls-cobalt">
          <span><span class="block font-bold">{{ o.title }}</span><span class="block" :class="[ui.muted]">{{ o.body }}</span></span>
        </label>
      </div>
    </fieldset>

    <div class="mt-6 grid gap-5">
      <div v-for="f in textFields" :key="f.key">
        <label :for="`pf-${f.key}`" :class="ui.label">{{ f.label }}</label>
        <input
          :id="`pf-${f.key}`"
          v-model="form[f.key]"
          :type="f.type"
          :autocomplete="f.autocomplete"
          :placeholder="f.placeholder"
          :class="[ui.input, errors[f.key] ? '!border-red-40 focus:!ring-red-40' : '']"
          :aria-invalid="!!errors[f.key]"
          :aria-describedby="errors[f.key] ? `pf-${f.key}-err` : undefined"
        >
        <p v-if="errors[f.key]" :id="`pf-${f.key}-err`" class="mt-1 text-xs text-red-40">{{ errors[f.key] }}</p>
      </div>
      <!-- Pesan bebas: kotak tinggi (±6 baris) -->
      <div>
        <label for="pf-message" :class="ui.label">Tulis pesan</label>
        <textarea
          id="pf-message"
          v-model="form.message"
          rows="6"
          class="resize-none"
          :class="[ui.input, errors.message ? '!border-red-40 focus:!ring-red-40' : '']"
          placeholder="Ceritakan rencana kolaborasi Anda, misalnya tujuan, waktu, dan perkiraan skala acara."
          :aria-invalid="!!errors.message"
          :aria-describedby="errors.message ? 'pf-message-err' : undefined"
        />
        <p v-if="errors.message" id="pf-message-err" class="mt-1 text-xs text-red-40">{{ errors.message }}</p>
      </div>
    </div>

    <label class="mt-6 flex items-start gap-3 text-sm">
      <input v-model="form.consent" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-kl-cobalt">
      <span>Saya setuju data ini dipakai tim SIRKEL untuk menindaklanjuti inquiry.</span>
    </label>
    <p v-if="errors.consent" class="mt-1 text-xs text-red-40">{{ errors.consent }}</p>

    <!-- CTA nonaktif sampai semua kolom wajib terisi -->
    <div class="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
      <BaseAction submit size="lg" icon="lucide:send" :disabled="!isComplete">Kirim inquiry</BaseAction>
    </div>
    <p v-if="hasErrors" class="mt-3 text-sm font-bold text-red-40" role="alert">Masih ada kolom yang perlu dicek.</p>
  </form>
</template>

<script setup lang="ts">
// Sapaan formal "Anda" untuk partner
const you = { suffix: ' Anda', Subject: 'Anda' }
interface InquiryForm {
  origin: 'internal' | 'external'
  company: string
  contact: string
  email: string
  phone: string
  message: string
  consent: boolean
}
type TextKey = 'company' | 'contact' | 'email' | 'phone'

const { ui, to } = useConcept()
const { show } = useToast()

const origins = [
  { id: 'external', title: 'Partner eksternal', body: 'Brand, agensi, event organizer, atau perusahaan lain.' },
  { id: 'internal', title: 'Unit bisnis Kompas', body: 'Tim internal di lingkungan Kompas Gramedia yang ingin kolaborasi.' },
] as const

const textFields: { key: TextKey, label: string, type: string, placeholder: string, autocomplete: string, required: boolean }[] = [
  { key: 'company', label: 'Perusahaan / Organisasi', type: 'text', placeholder: 'Nama perusahaan atau unit', autocomplete: 'organization', required: true },
  { key: 'contact', label: 'Nama kontak', type: 'text', placeholder: 'Nama lengkap', autocomplete: 'name', required: true },
  { key: 'email', label: 'Email', type: 'email', placeholder: 'nama@perusahaan.com', autocomplete: 'email', required: true },
  { key: 'phone', label: 'Telepon', type: 'tel', placeholder: '08xx xxxx xxxx', autocomplete: 'tel', required: true },
]

const blank = (): InquiryForm => ({ origin: 'external', company: '', contact: '', email: '', phone: '', message: '', consent: false })
const form = reactive<InquiryForm>(blank())
const errors = reactive<Record<string, string>>({})
const submitted = ref(false)
const refNo = ref('')

const hasErrors = computed(() => Object.values(errors).some(Boolean))
// Tombol kirim aktif setelah semua kolom wajib terisi dan persetujuan dicentang
const isComplete = computed(() => textFields.every(f => form[f.key].trim() !== '') && form.message.trim() !== '' && form.consent)

function validate() {
  errors.company = form.company.trim() ? '' : 'Isi nama perusahaan atau organisasi.'
  errors.contact = form.contact.trim() ? '' : 'Isi nama kontak.'
  errors.email = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(form.email.trim()) ? '' : 'Format email belum benar.'
  errors.phone = /^\+?\d[\d\s-]{7,15}$/.test(form.phone.trim()) ? '' : 'Isi nomor telepon yang valid (8–16 digit).'
  errors.message = form.message.trim() ? '' : 'Tulis pesan singkat tentang rencana kolaborasi Anda.'
  errors.consent = form.consent ? '' : 'Persetujuan diperlukan.'
  return !hasErrors.value
}

function submit() {
  if (!validate()) {
    nextTick(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    return
  }
  refNo.value = `SRK-${String(Date.now()).slice(-5)}`
  submitted.value = true
  show('Inquiry partnership terkirim (simulasi)')
}

function reset() {
  Object.assign(form, blank())
  Object.keys(errors).forEach(k => (errors[k] = ''))
  submitted.value = false
}

defineExpose({
  setOrigin: (o: InquiryForm['origin']) => { form.origin = o },
})
</script>
