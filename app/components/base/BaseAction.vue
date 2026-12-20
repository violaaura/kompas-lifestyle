<template>
  <!-- Tombol KV Creative · Cobalt -->
  <button
    :type="submit ? 'submit' : 'button'"
    :disabled="disabled"
    class="group inline-flex items-center justify-center gap-2 transition-all disabled:cursor-not-allowed font-grotesk font-semibold duration-200 active:scale-[0.97] disabled:active:scale-100 motion-reduce:active:scale-100" :class="[
      block ? 'w-full' : '',
      sizeClass,
      variantClass,
      disabledClass,
    ]"
    @click="onClick"
  >
    <slot />
    <Icon v-if="icon" :name="icon" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </button>
</template>

<script setup lang="ts">
interface Props {
  to?: string
  href?: string
  /** on-dark: tombol garis putih untuk latar gelap/berwarna */
  variant?: 'primary' | 'secondary' | 'ghost' | 'text' | 'inverse' | 'on-dark'
  size?: 'sm' | 'base' | 'lg'
  block?: boolean
  disabled?: boolean
  submit?: boolean
  icon?: string
}
const props = withDefaults(defineProps<Props>(), {
  to: '',
  href: '',
  variant: 'primary',
  size: 'base',
  block: false,
  disabled: false,
  submit: false,
  icon: '',
})
const emit = defineEmits<{ click: [event: MouseEvent] }>()

const sizeClass = computed(() => ({ sm: 'px-4 py-2 text-sm', base: 'px-5 py-3 text-[15px]', lg: 'px-7 py-4 text-base' })[props.size])

// KV SIRKEL: cobalt di latar terang, vermilion di latar gelap/cobalt, sekunder ghost, tanpa tombol tinta
const kv = {
  'primary': 'rounded-full bg-ls-cobalt text-white hover:bg-[#1A2DB0]',
  'secondary': 'rounded-full border border-ls-cobalt/40 text-ls-cobalt hover:border-ls-cobalt hover:bg-ls-cobalt/5',
  'ghost': 'rounded-full border border-ls-cobalt/40 text-ls-cobalt hover:border-ls-cobalt hover:bg-ls-cobalt/5',
  'text': 'px-0 py-0 text-ls-cobalt hover:underline underline-offset-4',
  // CTA vermilion (#FF4123): teks putih, hover sedikit lebih gelap
  'inverse': 'rounded-full bg-ls-lime text-white hover:bg-[#E0351A]',
  'on-dark': 'rounded-full border border-white/60 text-white hover:bg-white/10',
}

const variantClass = computed(() => kv[props.variant])
// Nonaktif: latar abu-abu + teks abu-abu (varian teks: hanya warna teks)
const disabledClass = computed(() => props.variant === 'text' ? 'disabled:text-grey-50 disabled:no-underline' : 'disabled:border-transparent disabled:bg-grey-20 disabled:text-grey-50')

function onClick(event: MouseEvent) {
  if (props.disabled)
    return
  emit('click', event)
  if (props.href)
    window.open(props.href, '_blank', 'noopener')
  else if (props.to)
    navigateTo(props.to)
}
</script>
