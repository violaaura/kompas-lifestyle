<template>
  <!--
    Semua merchandise di satu tempat — event, Kompas, dan Kompas Zine.
    Hanya produk & foto asli Gerai Kompas; transaksi tetap di gerai.kompas.id.
  -->
  <div class="space-y-6 pt-10 md:space-y-8 md:pt-14" :class="[ui.container]">
    <section class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 class="font-grotesk text-[40px] font-extrabold leading-[1] tracking-[-0.045em] md:text-[64px]">Merchandise.</h1>
        <p class="mt-3 max-w-xl text-kl-ink/70">Dari event, Kompas, dan Kompas Zine. Pembelian lewat Gerai Kompas.</p>
      </div>
      <BaseAction href="https://gerai.kompas.id/" icon="lucide:arrow-up-right" class="self-start md:self-auto">Belanja di Gerai Kompas</BaseAction>
    </section>


    <section v-if="items.length" class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
      <a v-for="m in items" :key="m.url + m.name" :href="m.url" target="_blank" rel="noopener" class="group block">
        <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ls-sand">
          <img v-if="m.kind === 'zine'" :src="publicAsset(m.image)" :alt="`Sampul ${m.name}`" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105">
          <img v-else :src="m.image" :alt="m.name" loading="lazy" class="h-full w-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-105" :class="[m.price === 'Habis' ? 'opacity-50 grayscale' : '']">
          <span v-if="m.tag" class="absolute bottom-3 left-3 rounded-full bg-ls-ink/85 px-3 py-1 font-grotesk text-xs font-semibold text-white">{{ m.tag }}</span>
        </div>
        <p class="mt-3 line-clamp-2 font-grotesk text-lg font-bold leading-snug tracking-[-0.02em] group-hover:text-kl-cobalt">{{ m.name }}</p>
        <p class="mt-0.5 truncate text-sm text-kl-ink/60">{{ m.series }}</p>
        <!-- Harga di bawah nama & seri; harga coret hanya jika Gerai Kompas sedang diskon -->
        <p v-if="m.price" class="mt-2 flex flex-wrap items-baseline gap-x-2 font-grotesk">
          <span class="text-base font-bold" :class="[m.price === 'Habis' ? 'text-kl-ink/50' : 'text-kl-ink']">{{ m.price }}</span>
          <s v-if="m.originalPrice" class="text-sm text-kl-ink/45"><span class="sr-only">Harga sebelum diskon </span>{{ m.originalPrice }}</s>
        </p>
      </a>
    </section>

    <!-- Belum ada produk -->
    <section v-else class="rounded-3xl bg-white p-8 text-center md:p-12">
      <Icon name="lucide:shirt" class="mx-auto h-8 w-8 text-kl-cobalt" />
      <p class="mt-4 font-grotesk text-2xl font-extrabold tracking-[-0.03em]">Merchandise segera hadir.</p>
      <p class="mx-auto mt-2 max-w-md text-sm text-kl-ink/70">Begitu rilis, koleksinya tampil di sini dan dijual lewat Gerai Kompas.</p>
    </section>

    <p class="text-xs text-kl-ink/60">{{ merchPriceNote }} Pembelian dilakukan di Gerai Kompas.</p>
  </div>
</template>

<script setup lang="ts">
import { eventMerch, merchItems, merchPriceNote, zines } from '~/data/merch'

const { ui } = useConcept()
useHead({ title: 'Merchandise' })

interface Item { name: string, series: string, price: string, originalPrice?: string, image: string, url: string, kind: 'kompas' | 'event' | 'zine', tag?: string }

// Produk asli Gerai Kompas (data/merch.ts); merch komunitas belum dirilis
const items: Item[] = [
  ...eventMerch.map(m => ({ ...m, kind: 'event' as const, tag: m.event })),
  ...merchItems.map(m => ({ ...m, kind: 'kompas' as const })),
  ...zines.map(z => ({ ...z, kind: 'zine' as const, tag: 'Kompas Zine' })),
]
</script>
