<template>
  <label class="relative flex items-center">
    <span class="sr-only">{{ label }}</span>
    <Icon name="lucide:search" class="pointer-events-none absolute h-4 w-4 left-4 text-kl-ink/45" />
    <input
      v-model="model"
      type="search"
      :placeholder="placeholder"
      class="!pl-11" :class="[ui.input]"
    >
    <button v-if="model" type="button" class="absolute right-2 grid h-7 w-7 place-items-center rounded-full hover:bg-kl-ink/10" aria-label="Hapus pencarian" @click="model = ''">
      <Icon name="lucide:x" class="h-4 w-4" />
    </button>
  </label>
</template>

<script setup lang="ts">
interface Props {
  placeholder?: string
  label?: string
}
withDefaults(defineProps<Props>(), { placeholder: 'Cari…', label: 'Cari' })
const model = defineModel<string>({ default: '' })
const { ui } = useConcept()
</script>
