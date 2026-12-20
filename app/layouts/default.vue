<template>
  <div class="flex min-h-screen flex-col" :class="[ui.page]">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black">Lewati ke konten</a>
    <LayoutHeader />
    <!-- Jarak akhir konten ke footer seragam 200px di semua halaman (halaman layar-penuh seperti Masuk: meta flushFooter) -->
    <main id="main" class="flex-1" :class="[route.meta.flushFooter ? '' : 'pb-[200px]']">
      <!-- Konten JSON gagal dimuat: error state + coba lagi (data dirakit ulang dengan memuat ulang halaman) -->
      <div v-if="sirkel.status === 'error'" class="pt-16" :class="[ui.container]">
        <BaseEmpty
          :image="publicAsset('/img/empty/event-kosong.webp')"
          title="Konten belum bisa dimuat"
          body="Periksa koneksi internetmu, lalu coba lagi sebentar."
        >
          <BaseAction icon="lucide:rotate-cw" @click="retry">Coba lagi</BaseAction>
        </BaseEmpty>
      </div>
      <slot v-else />
    </main>
    <LayoutFooter />
    <LayoutPreviewDock />
    <LayoutToasts />
  </div>
</template>

<script setup lang="ts">
const { ui } = useConcept()
const route = useRoute()
const sirkel = useSirkelStore()
function retry() {
  window.location.reload()
}

useHead({
  titleTemplate: t => (t && t !== 'SIRKEL' ? `${t} · SIRKEL` : 'SIRKEL'),
})
</script>
