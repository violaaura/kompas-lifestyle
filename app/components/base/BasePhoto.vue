<template>
  <!-- Aset resmi (URL penuh, mis. dari campaign.kompas.id) dirender apa adanya; selain itu lewat provider Unsplash -->
  <img
    v-if="photo.src.startsWith('http')"
    :src="photo.src"
    :alt="photo.alt"
    :width="width"
    :height="height"
    :loading="eager ? 'eager' : 'lazy'"
    class="kl-img block h-full w-full object-cover" :class="[loaded && 'is-loaded', imgClass]"
    @load="loaded = true"
    @error="loaded = true"
  >
  <NuxtImg
    v-else
    :src="photo.src"
    :alt="photo.alt"
    :width="width"
    :height="height"
    :modifiers="{ fit: 'crop', crop: 'faces,entropy', q: quality, auto: 'format' }"
    :loading="eager ? 'eager' : 'lazy'"
    class="kl-img block h-full w-full object-cover" :class="[loaded && 'is-loaded', imgClass]"
    @load="loaded = true"
    @error="loaded = true"
  />
</template>

<script setup lang="ts">
import type { Photo } from '~/types/lifestyle'

interface Props {
  photo: Photo
  width: number
  height: number
  eager?: boolean
  imgClass?: string
  /** Kualitas JPEG/WebP (Unsplash). Hero memakai nilai lebih tinggi */
  quality?: number
}
withDefaults(defineProps<Props>(), { eager: false, imgClass: '', quality: 72 })
// Pudar-masuk setelah dimuat; gambar dari cache dianggap sudah dimuat
const loaded = ref(false)
const instance = getCurrentInstance()
onMounted(() => {
  const el = instance?.proxy?.$el as HTMLImageElement | undefined
  if (!el || (el.complete && el.naturalWidth > 0))
    loaded.value = true
})
</script>
