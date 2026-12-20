<template>
  <Teleport to="body">
    <!-- Sheet ekspresif -->
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-[80] flex items-end justify-center bg-kl-ink/60 p-0 font-dmsans text-kl-ink sm:items-center sm:p-6" @click.self="emit('close')">
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          class="max-h-[92vh] w-full overflow-y-auto rounded-2xl border border-kl-ink/10 bg-white shadow-[0_12px_32px_rgba(20,20,20,0.08)] sm:max-w-xl"
        >
          <div class="sticky top-0 flex items-center justify-between border-b border-kl-ink/10 bg-kl-paper px-5 py-4">
            <p class="font-grotesk text-xl font-bold tracking-[-0.02em]">{{ title }}</p>
            <button type="button" class="grid h-9 w-9 place-items-center rounded-full border border-kl-ink/15 hover:bg-kl-ink hover:text-kl-paper" aria-label="Tutup" @click="emit('close')">
              <Icon name="lucide:x" class="h-4 w-4" />
            </button>
          </div>
          <div class="p-5">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  open: boolean
  title: string
  size?: 'sm' | 'md' | 'lg'
}
const props = withDefaults(defineProps<Props>(), { size: 'md' })
const emit = defineEmits<{ close: [] }>()

onKeyStroke('Escape', () => {
  if (props.open)
    emit('close')
})
</script>
