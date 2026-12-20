<template>
  <!-- Ringkasan: cuplikan satu per tab (bukan daftar penuh), supaya tiap tab lain punya alasan untuk dibuka -->
  <div class="space-y-14 pt-10 md:space-y-16 md:pt-14" :class="[ui.container]">
    <section class="grid gap-8 lg:grid-cols-12">
      <p class="lg:col-span-6" :class="[ui.h3]">{{ community.description }}</p>
      <ul class="space-y-4 lg:col-span-5 lg:col-start-8">
        <li v-for="v in community.values" :key="v.title" class="flex gap-3">
          <Icon name="lucide:check" class="mt-1 h-4 w-4 shrink-0" :class="[ui.accentText]" />
          <div>
            <p class="font-bold">{{ v.title }}</p>
            <p :class="ui.muted">{{ v.body }}</p>
          </div>
        </li>
      </ul>
    </section>


    <!-- Galeri — dari kegiatan yang sudah berlangsung, atau foto komunitas bila belum ada; tile pertama lebar -->
    <section v-if="galleryTiles.length" id="galeri" class="scroll-mt-header">
      <BaseSectionHead title="Galeri" :link-to="hubPath('/activities')" link-label="Semua kegiatan" />
      <!-- HP: 1 besar di atas (selebar konten) + 2 kolom di bawah. Desktop: satu baris 2:1:1 -->
      <div class="grid grid-cols-2 grid-rows-[220px_160px] gap-3 md:grid-cols-4 md:grid-rows-[340px]">
        <button
          v-for="(t, i) in galleryTiles"
          :key="t.key"
          type="button"
          :aria-label="t.title ? `Buka ${t.sub} ${t.title}` : `Buka foto ${i + 1} dari ${t.photos.length}`"
          class="group relative cursor-zoom-in overflow-hidden rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brc-cobalt" :class="[i === 0 ? 'col-span-2' : '']"
          @click="openLightbox(t)"
        >
          <BasePhoto :photo="t.photo" :width="i === 0 ? 760 : 380" :height="420" :img-class="`absolute inset-0 ${klPhotoHover}`" />
          <template v-if="t.title">
            <span class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" aria-hidden="true" />
            <span class="absolute inset-x-0 bottom-0 p-3 text-white md:p-5">
              <span class="block font-grotesk text-sm font-bold leading-tight tracking-[-0.02em] md:text-lg">{{ t.title }}</span>
              <span class="mt-0.5 block text-xs text-white/75 md:text-sm">{{ t.sub }}</span>
            </span>
          </template>
        </button>
      </div>
      <!-- Klik tile langsung membuka popup galeri layar penuh: foto event itu, atau foto komunitas -->
      <BaseLightbox v-if="lightboxPhotos.length" v-model:open="lightboxOpen" v-model:index="lightboxIndex" :photos="lightboxPhotos" :title="lightboxTitle" />
    </section>
  </div>
</template>

<script setup lang="ts">
import type { EventItem, Photo } from '~/types/lifestyle'

const { community, hubPath } = useCommunityHub('overview')
useHashScroll()
const { ui } = useConcept()
const { pastEvents } = useCatalog()
// Event MVP membawa galeri foto kegiatan (bentuk data MvpEvent)
const galleryEvents = [...pastEvents]
  .filter(e => e.communityId === community.id)
  .map(e => e as EventItem & { gallery?: Photo[] })
  .filter((e): e is EventItem & { gallery: Photo[] } => !!e.gallery?.length)
  .sort((a, b) => b.startsAt.localeCompare(a.startsAt))
// Tile event: popup berisi semua foto event itu, mulai dari foto pertama.
// Tanpa event bergaleri: tile foto komunitas, popup berisi semua foto komunitas mulai dari foto yang diklik.
interface GalleryTile { key: string, photo: Photo, photos: Photo[], start: number, title?: string, sub?: string }
const communityPhotos: Photo[] = [community.cover, ...community.gallery].filter((p, i, all) => all.findIndex(x => x.src === p.src) === i)
const galleryTiles: GalleryTile[] = galleryEvents.length
  ? galleryEvents.slice(0, 3).map(e => ({ key: e.id, photo: e.gallery[0]!, photos: e.gallery, start: 0, title: e.title, sub: `${e.gallery.length} foto` }))
  : communityPhotos.slice(0, 3).map((p, i) => ({ key: p.src, photo: p, photos: communityPhotos, start: i }))
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
const lightboxPhotos = ref<Photo[]>([])
const lightboxTitle = ref('')
function openLightbox(t: GalleryTile) {
  lightboxPhotos.value = t.photos
  lightboxTitle.value = t.title ?? community.name
  lightboxIndex.value = t.start
  lightboxOpen.value = true
}
</script>
