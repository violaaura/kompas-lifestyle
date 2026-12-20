<template>
  <!--
    Panduan ringkas — panel nilai (pembuka) → aturan main sebagai kartu → FAQ komunitas.
    BRC: isi mengikuti BRC Membership Passport & BRC Member Hub.
  -->
  <div class="space-y-6 pt-10 md:space-y-8 md:pt-14" :class="[ui.container]">
    <!-- 1. Pembuka: judul + nilai komunitas -->
    <section class="overflow-hidden rounded-3xl p-6 text-white md:p-10" :class="[community.id === 'brc' ? 'bg-kl-cobalt' : 'bg-ls-ink']">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="font-grotesk text-[34px] font-extrabold leading-[1.02] tracking-[-0.045em] md:text-[52px]">Panduan {{ community.shortName }}.</h1>
          <p class="mt-3 max-w-xl text-white/75">{{ community.id === 'brc' ? 'Diringkas dari BRC Membership Passport dan BRC Member Hub.' : `Cara main bareng di ${community.shortName}, dari pengelolanya.` }}</p>
        </div>
        <ul v-if="community.id === 'brc'" class="flex flex-wrap gap-2" aria-label="Motto BRC">
          <li v-for="m in ['Show up', 'Connect', 'Contribute', 'Belong']" :key="m" class="rounded-full bg-white/10 px-3.5 py-1.5 font-grotesk text-sm font-semibold">{{ m }}</li>
        </ul>
      </div>
      <ol v-if="community.values.length" class="mt-8 grid gap-6 border-t border-white/15 pt-8 md:grid-cols-3">
        <li v-for="(v, i) in community.values" :key="v.title">
          <span class="font-grotesk text-sm font-bold text-ls-lime">{{ String(i + 1).padStart(2, '0') }}</span>
          <p class="mt-2 font-grotesk text-xl font-bold tracking-[-0.02em]">{{ v.title }}</p>
          <p class="mt-1.5 text-sm leading-relaxed text-white/75">{{ v.body }}</p>
        </li>
      </ol>
    </section>

    <!-- 2. Aturan main: satu kartu per kelompok -->
    <section v-if="community.guidelines.length" id="aturan" class="scroll-mt-header">
      <h2 class="px-1 font-grotesk text-[28px] font-extrabold leading-[1.02] tracking-[-0.045em] md:text-[40px]">Aturan main.</h2>
      <div class="mt-5 grid gap-4 md:grid-cols-2 md:gap-6">
        <article
          v-for="(g, i) in community.guidelines"
          :id="g.id"
          :key="g.id"
          class="scroll-mt-header rounded-3xl p-6 md:p-8" :class="[g.id === 'accountability' ? 'bg-ls-ink text-white md:col-span-2' : 'px-0', community.guidelines.length % 2 === 1 && g.id !== 'accountability' && i === community.guidelines.length - 1 ? 'md:col-span-2' : '']"
        >
          <p class="font-grotesk text-sm font-semibold" :class="[g.id === 'accountability' ? 'text-ls-lime' : 'text-kl-cobalt']">{{ String(i + 1).padStart(2, '0') }} · {{ g.label }}</p>
          <p class="mt-2 font-grotesk text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">{{ g.headline }}</p>
          <!-- Tanggung jawab: tahapan berurutan -->
          <ol v-if="g.id === 'accountability'" class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li v-for="r in g.rules" :key="r.title" class="rounded-2xl bg-white/10 p-4">
              <p class="font-grotesk font-bold">{{ r.title }}</p>
              <p class="mt-1 text-sm text-white/70">{{ r.body }}</p>
            </li>
          </ol>
          <ul v-else class="mt-5 space-y-3">
            <li v-for="r in g.rules" :key="r.title" class="flex gap-3">
              <Icon name="lucide:check" class="mt-1 h-4 w-4 shrink-0 text-kl-cobalt" />
              <p class="text-[15px] leading-relaxed"><span class="font-semibold">{{ /[.?!]$/.test(r.title) ? r.title : `${r.title}.` }}</span> <span class="text-kl-ink/70">{{ r.body }}</span></p>
            </li>
          </ul>
          <p v-if="g.note" class="mt-5 rounded-2xl p-4 text-sm" :class="[g.id === 'accountability' ? 'bg-white/10 text-white/80' : g.id === 'safety' ? 'bg-kl-tint font-semibold' : 'bg-kl-ink/[0.04] text-kl-ink/75']">{{ g.note }}</p>
        </article>
      </div>
    </section>

    <!-- 3. FAQ tiap komunitas -->
    <section v-if="faqs.length" id="faq" class="scroll-mt-header grid gap-6 rounded-3xl p-6 px-0 pb-0 md:p-10 md:pb-0 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <p class="font-grotesk text-[28px] font-extrabold leading-[1.02] tracking-[-0.045em] md:text-[40px]">FAQ.</p>
        <p class="mt-3 text-sm text-kl-ink/70">
          <template v-if="community.id === 'brc'">Dari BRC Member Hub. </template>
        </p>
        <p v-if="community.social" class="mt-4 font-grotesk text-sm font-semibold">{{ community.social.instagram }} · {{ community.social.hashtag }}</p>
      </div>
      <div class="divide-y divide-kl-ink/10 border-y border-kl-ink/10 lg:col-span-8">
        <details v-for="f in faqs" :key="f.q" class="group py-4">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-grotesk font-bold">
            {{ f.q }}
            <Icon name="lucide:plus" class="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
          </summary>
          <p class="mt-2 whitespace-pre-line text-kl-ink/75">{{ f.a }}</p>
        </details>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { community } = useCommunityHub('about')
useHashScroll()
const { faqs } = useCommunityFaq(community)
const { ui } = useConcept()
useHead({ title: `Panduan · ${community.shortName}` })
</script>
