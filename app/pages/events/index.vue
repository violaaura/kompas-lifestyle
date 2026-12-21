<template>
  <div v-if="page">
    <section class="border-b border-kl-ink/10">
      <!-- Hero: teks "segera hadir" di kiri, foto crew BRC besar di kanan; ujung bawah foto menempel ke garis pembatas.
           Desktop: foto absolut di kanan-bawah dan boleh tumpang tindih dengan area teks — hanya bagian langit/kota
           (±25% kiri foto) yang tertimpa, orangnya tetap bebas karena kolom teks dibatasi 44%.
           HP: foto di bawah teks, diperbesar 140% (latar kiri-kanan terpotong); tablet: selebar konten. Tepi foto sudah memudar ke putih, jadi tanpa bingkai. -->
      <div class="relative pt-12 md:pt-16 lg:min-h-[540px] lg:pb-16" :class="[ui.container]">
        <nav class="mb-4 flex items-center gap-1" :class="[ui.muted]" aria-label="Breadcrumb">
          <NuxtLink :to="to()" class="hover:underline">Beranda</NuxtLink><Icon name="lucide:chevron-right" class="h-3.5 w-3.5" /><span>Event</span>
        </nav>
        <div class="relative z-10 lg:max-w-[44%]">
          <!-- Hero dari eventpage.json; badge kosong = disembunyikan -->
          <span v-if="page.hero.badge" class="mt-3 inline-flex items-center gap-2 rounded-full bg-ls-cobalt/10 px-3 py-1 font-grotesk text-sm font-semibold text-ls-cobalt">
            <span class="relative flex h-2 w-2" aria-hidden="true">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-ls-cobalt opacity-60" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-ls-cobalt" />
            </span>
            {{ page.hero.badge }}
          </span>
          <h1 class="mt-4 max-w-3xl" :class="[ui.display]">{{ page.hero.title }}</h1>
          <p class="mt-4 max-w-2xl text-base leading-relaxed text-kl-ink/70 md:text-lg">{{ page.hero.lede }}</p>
        </div>
        <!-- HP: foto 140% lebar layar di tengah, sisi kiri-kanan (latar) terpotong -->
        <div class="-mx-6 mt-6 overflow-hidden md:mx-0 md:mt-8 md:overflow-visible lg:mt-0">
          <img
            :src="heroSrc"
            width="1292"
            height="694"
            :alt="page.hero.image.alt"
            fetchpriority="high"
            class="pointer-events-none -ml-[20%] block h-auto w-[140%] max-w-none select-none mix-blend-multiply md:ml-0 md:w-full lg:absolute lg:bottom-0 lg:right-8 lg:w-[min(68%,880px)]"
          >
        </div>
      </div>
    </section>

    <!-- Directory -->
    <section class="pt-12 md:pt-16" :class="[ui.container]">
      <!-- Daftar event dari eventpage.json (list.eventIds), tampil sesuai urutan -->
      <BaseSectionHead compact :title="page.list.title" />
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <EventCard v-for="e in listed" :key="e.id" :event="e" :past-badge="page.list.pastBadge" />
      </div>
      <BaseEmpty
        v-if="!listed.length"
        :image="publicAsset('/img/empty/event-kosong.webp')"
        :title="page.list.empty.title"
        :body="page.list.empty.body"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Event' })
const { ui, to } = useConcept()
const { eventById } = useCatalog()
const page = computed(() => useSirkelStore().eventPage!)
const heroSrc = computed(() => {
  const src = page.value.hero.image.src
  return src.startsWith('/') ? publicAsset(src) : src
})
const listed = computed(() => (page.value?.list.eventIds ?? []).flatMap((id) => {
  const e = eventById(id)
  return e ? [e] : []
}))
</script>
