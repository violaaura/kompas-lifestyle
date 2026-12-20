<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <!-- Popup galeri layar penuh: foto ukuran penuh, sebelumnya/berikutnya, thumbnail, tutup di kanan atas -->
      <div
        v-if="open && current"
        role="dialog"
        aria-modal="true"
        :aria-label="`Galeri ${title}`"
        class="fixed inset-0 z-[90] flex flex-col bg-black font-grotesk text-white"
      >
        <div class="flex items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
          <p class="text-sm font-medium tabular-nums text-white/70" aria-live="polite">
            {{ index + 1 }} / {{ photos.length }}
          </p>
          <button
            ref="closeButton"
            type="button"
            class="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Tutup galeri"
            @click="close"
          >
            <Icon name="lucide:x" class="h-5 w-5" />
          </button>
        </div>

        <div ref="stage" class="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" @click.self="close">
          <img
            :key="current.src"
            :src="fullSrc(current)"
            :alt="current.alt"
            class="max-h-full max-w-full select-none rounded-lg object-contain"
            draggable="false"
          >
          <template v-if="photos.length > 1">
            <button
              type="button"
              class="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:left-6 md:bg-white/10"
              aria-label="Foto sebelumnya"
              @click="go(-1)"
            >
              <Icon name="lucide:chevron-left" class="h-6 w-6" />
            </button>
            <button
              type="button"
              class="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:right-6 md:bg-white/10"
              aria-label="Foto berikutnya"
              @click="go(1)"
            >
              <Icon name="lucide:chevron-right" class="h-6 w-6" />
            </button>
          </template>
        </div>

        <p class="mx-auto max-w-2xl px-4 pt-3 text-center text-sm text-white/70">
          {{ current.alt }}
        </p>

        <div v-if="photos.length > 1" class="overflow-x-auto py-4">
          <div class="mx-auto flex w-max gap-2 px-4">
            <button
              v-for="(p, i) in photos"
              :key="p.src"
              ref="thumbs"
              type="button"
              class="h-14 w-20 shrink-0 overflow-hidden rounded-md ring-2 ring-offset-2 ring-offset-black transition md:h-16 md:w-24"
              :class="[i === index ? 'opacity-100 ring-white' : 'opacity-50 ring-transparent hover:opacity-90']"
              :aria-label="`Lihat foto ${i + 1} dari ${photos.length}`"
              :aria-current="i === index ? 'true' : undefined"
              @click="index = i"
            >
              <BasePhoto :photo="p" :width="192" :height="128" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import type { Photo } from '~/types/lifestyle'

interface Props {
  photos: Photo[]
  /** Nama galeri untuk pembaca layar, mis. judul event */
  title: string
}
const props = defineProps<Props>()
const open = defineModel<boolean>('open', { default: false })
const index = defineModel<number>('index', { default: 0 })

const current = computed(() => props.photos[index.value])
const img = useImage()
// Foto penuh tanpa crop: aset resmi (URL penuh) apa adanya, foto Unsplash diminta lebar 1920 dengan rasio asli
function fullSrc(p: Photo) {
  return p.src.startsWith('http') ? p.src : img(p.src, { width: 1920, fit: 'max', q: 82, auto: 'format' })
}

function go(step: number) {
  const n = props.photos.length
  if (n)
    index.value = (index.value + step + n) % n
}
function close() {
  open.value = false
}

onKeyStroke('Escape', () => open.value && close())
onKeyStroke('ArrowLeft', () => open.value && go(-1))
onKeyStroke('ArrowRight', () => open.value && go(1))

// Geser kiri/kanan di layar sentuh
const stage = ref<HTMLElement | null>(null)
useSwipe(stage, {
  onSwipeEnd(_e, direction) {
    if (direction === 'left')
      go(1)
    else if (direction === 'right')
      go(-1)
  },
})

// Halaman di belakang tidak ikut menggulir; fokus ke tombol tutup saat dibuka
const scrollLocked = useScrollLock(document.body)
const closeButton = ref<HTMLButtonElement | null>(null)
watch(open, (isOpen) => {
  scrollLocked.value = isOpen
  if (isOpen)
    nextTick(() => closeButton.value?.focus())
})
onBeforeUnmount(() => {
  scrollLocked.value = false
})

// Thumbnail aktif selalu terlihat di strip
const thumbs = ref<HTMLButtonElement[]>([])
watch(index, (i) => {
  nextTick(() => thumbs.value[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }))
})
</script>
