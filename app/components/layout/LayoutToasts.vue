<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-36 z-[60] flex flex-col items-center gap-2 px-4 md:bottom-8" aria-live="polite">
    <TransitionGroup
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 translate-y-3"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto flex max-w-md items-center gap-3 px-4 py-3 text-sm shadow-lg rounded-full border border-kl-ink/15 bg-kl-tint font-grotesk font-medium text-kl-ink"
      >
        <Icon :name="t.tone === 'success' ? 'lucide:circle-check' : 'lucide:info'" class="h-4 w-4 shrink-0" />
        <span>{{ t.text }}</span>
        <button type="button" class="ml-1 opacity-60 hover:opacity-100" aria-label="Tutup notifikasi" @click="dismiss(t.id)">
          <Icon name="lucide:x" class="h-4 w-4" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
const { toasts, dismiss } = useToast()
</script>
