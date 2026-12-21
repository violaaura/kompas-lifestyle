<template>
  <!-- Konfirmasi -->
  <div v-if="submitted" class="p-6 md:p-10 rounded-2xl border border-kl-ink/10 bg-white" aria-live="polite">
    <span class="grid h-14 w-14 place-items-center rounded-full rounded-2xl border border-kl-ink/10 bg-kl-tint">
      <Icon name="lucide:check" class="h-7 w-7" />
    </span>
    <p class="mt-5" :class="[ui.h2]">Terima kasih{{ firstName ? `, ${firstName}` : '' }}!</p>
    <p class="mt-3 max-w-xl" :class="[ui.body]">
      Inquiry<template v-if="answers.company"> dari <strong>{{ answers.company }}</strong></template> sudah kami terima. Tim {{ origin === 'internal' ? `SIRKEL akan berkoordinasi dengan unit bisnis${you.suffix}` : `partnership akan menghubungi${you.suffix}` }} <template v-if="answers.email">melalui {{ answers.email }}</template>.
    </p>
    <dl class="mt-6 grid gap-4 p-5 text-sm sm:grid-cols-2 border border-kl-ink/30">
      <div><dt :class="ui.muted">Nomor referensi</dt><dd class="font-bold">{{ refNo }}</dd></div>
      <div><dt :class="ui.muted">Jalur</dt><dd class="font-bold">{{ content.origins.find(o => o.id === origin)?.title }}</dd></div>
    </dl>
    <div class="mt-6 flex flex-wrap gap-3">
      <BaseAction variant="secondary" @click="reset">Kirim inquiry lain</BaseAction>
      <BaseAction :to="to(communitiesPath)" variant="text">Lihat komunitas</BaseAction>
    </div>
  </div>

  <!-- Form: pertanyaan dari sirkel/partnership.json -->
  <form v-else class="w-full max-w-[480px]" novalidate aria-labelledby="inquiry-title" @submit.prevent="submit">
    <!-- Judul form 28px; tabindex -1 supaya bisa menerima fokus dari tombol melayang (HP) -->
    <h2 id="inquiry-title" tabindex="-1" class="mb-6 font-grotesk text-[28px] font-extrabold leading-[1.05] tracking-[-0.04em] text-kl-ink focus:outline-none">{{ content.title }}</h2>
    <fieldset>
      <legend :class="ui.label">{{ content.originLabel }}</legend>
      <div class="grid gap-3 sm:grid-cols-2">
        <label
          v-for="o in content.origins"
          :key="o.id"
          class="flex cursor-pointer items-start gap-3 p-4 transition-colors rounded-2xl border" :class="[
            origin === o.id ? 'border-ls-cobalt bg-ls-cobalt/[0.06]' : 'border-kl-ink/15 hover:border-ls-cobalt/50',
          ]"
        >
          <input v-model="origin" type="radio" name="origin" :value="o.id" class="mt-1 accent-ls-cobalt">
          <span><span class="block font-bold">{{ o.title }}</span><span class="block" :class="[ui.muted]">{{ o.body }}</span></span>
        </label>
      </div>
    </fieldset>

    <div class="mt-6 grid gap-5">
      <div v-for="q in content.questions" :key="q.key">
        <label :for="`pf-${q.key}`" :class="ui.label">{{ q.label }}</label>
        <!-- Pesan bebas: kotak tinggi (±6 baris) -->
        <textarea
          v-if="q.type === 'textarea'"
          :id="`pf-${q.key}`"
          v-model="answers[q.key]"
          rows="6"
          class="resize-none"
          :class="[ui.input, errors[q.key] ? '!border-red-40 focus:!ring-red-40' : '']"
          :placeholder="q.placeholder"
          :aria-invalid="!!errors[q.key]"
          :aria-describedby="errors[q.key] ? `pf-${q.key}-err` : undefined"
        />
        <input
          v-else
          :id="`pf-${q.key}`"
          v-model="answers[q.key]"
          :type="q.type"
          :autocomplete="q.autocomplete"
          :placeholder="q.placeholder"
          :class="[ui.input, errors[q.key] ? '!border-red-40 focus:!ring-red-40' : '']"
          :aria-invalid="!!errors[q.key]"
          :aria-describedby="errors[q.key] ? `pf-${q.key}-err` : undefined"
        >
        <p v-if="errors[q.key]" :id="`pf-${q.key}-err`" class="mt-1 text-xs text-red-40">{{ errors[q.key] }}</p>
      </div>
    </div>

    <label class="mt-6 flex items-start gap-3 text-sm">
      <input v-model="consent" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-kl-cobalt">
      <span>{{ content.consent }}</span>
    </label>
    <p v-if="errors.consent" class="mt-1 text-xs text-red-40">{{ errors.consent }}</p>

    <!-- CTA nonaktif sampai semua kolom wajib terisi -->
    <div class="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
      <BaseAction submit size="lg" icon="lucide:send" :disabled="!isComplete">{{ content.submitLabel }}</BaseAction>
    </div>
    <p v-if="hasErrors" class="mt-3 text-sm font-bold text-red-40" role="alert">Masih ada kolom yang perlu dicek.</p>
  </form>
</template>

<script setup lang="ts">
import type { PartnershipFormContent, PartnershipOrigin } from '~/types/sirkel'

interface Props {
  /** Isi form dari sirkel/partnership.json */
  content: PartnershipFormContent
}
const props = defineProps<Props>()

// Sapaan formal "Anda" untuk partner
const you = { suffix: ' Anda' }
const { ui, to } = useConcept()
const { communitiesPath } = useCatalog()
const { show } = useToast()

const blankAnswers = () => Object.fromEntries(props.content.questions.map(q => [q.key, ''])) as Record<string, string>
const origin = ref<PartnershipOrigin>(props.content.origins[0]?.id ?? 'external')
const answers = reactive<Record<string, string>>(blankAnswers())
const consent = ref(false)
const errors = reactive<Record<string, string>>({})
const submitted = ref(false)
const refNo = ref('')
const firstName = computed(() => (answers.contact ?? '').trim().split(' ')[0] ?? '')

const hasErrors = computed(() => Object.values(errors).some(Boolean))
const filled = (key: string) => (answers[key] ?? '').trim() !== ''
// Tombol kirim aktif setelah semua kolom wajib terisi dan persetujuan dicentang
const isComplete = computed(() => props.content.questions.every(q => !q.required || filled(q.key)) && consent.value)

const FORMAT: Partial<Record<PartnershipFormContent['questions'][number]['type'], RegExp>> = {
  email: /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/,
  tel: /^\+?\d[\d\s-]{7,15}$/,
}

function validate() {
  for (const q of props.content.questions) {
    const v = (answers[q.key] ?? '').trim()
    const badFormat = v !== '' && FORMAT[q.type] && !FORMAT[q.type]!.test(v)
    errors[q.key] = (q.required && !v) || badFormat ? q.error : ''
  }
  errors.consent = consent.value ? '' : 'Persetujuan diperlukan.'
  return !hasErrors.value
}

function submit() {
  if (!validate()) {
    nextTick(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    return
  }
  refNo.value = `SRK-${String(Date.now()).slice(-5)}`
  submitted.value = true
  show('Inquiry partnership terkirim')
}

function reset() {
  Object.assign(answers, blankAnswers())
  consent.value = false
  origin.value = props.content.origins[0]?.id ?? 'external'
  Object.keys(errors).forEach(k => (errors[k] = ''))
  submitted.value = false
}

defineExpose({
  setOrigin: (o: PartnershipOrigin) => { origin.value = o },
})
</script>
