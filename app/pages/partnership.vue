<template>
  <!-- Konteks + logo partner di kiri, form di kanan; keduanya dipusatkan -->
  <!-- Isi dari sirkel/partnership.json -->
  <div v-if="content" class="bg-kl-paper">
    <div class="flex flex-col gap-10 pt-10 md:pt-14 lg:flex-row lg:justify-center lg:gap-24" :class="[ui.container]">
      <aside class="lg:w-[360px] lg:shrink-0">
        <div class="lg:sticky lg:top-[calc(var(--kl-header)+32px)]">
          <h1 class="font-grotesk text-[48px] font-extrabold leading-[1.04] tracking-[-0.04em] text-kl-ink">{{ content.intro.title }} <LifestyleLogo size="inline" class="ml-1" /></h1>
          <p class="mt-4" :class="[ui.body]">{{ content.intro.lede }}</p>

          <div class="mt-10 border-t border-kl-ink/10 pt-6">
            <p class="font-grotesk text-sm font-semibold text-kl-ink/60">{{ content.intro.partnersLabel }}</p>
            <ul class="mt-4 grid grid-cols-3 gap-2">
              <!-- Kotak logo 3:2 -->
              <li v-for="p in content.partners" :key="p.name" class="grid aspect-[3/2] place-items-center rounded-xl bg-ls-sand px-3" :title="p.context ? `${p.name} · ${p.context}` : p.name">
                <img :src="p.logo" :alt="p.name" loading="lazy" referrerpolicy="no-referrer" class="max-h-10 w-full object-contain mix-blend-multiply" :class="[p.darken ? 'brightness-0' : '', p.enlarge ? 'scale-150' : '']">
              </li>
            </ul>
          </div>
        </div>
      </aside>

      <section id="inquiry" ref="inquiryEl" class="w-full scroll-mt-[calc(var(--kl-header)+24px)] lg:w-[480px] lg:shrink-0">
        <PartnershipForm ref="formRef" :content="content.form" />
      </section>
    </div>

    <!-- HP saja: tombol melayang "Kirim inquiry" selama awal form belum terlihat (tertutup daftar logo partner).
         Klik → gulir ke judul form; tombol hilang begitu form tercapai, muncul lagi bila form kembali di bawah layar. -->
    <Transition
      enter-active-class="transition duration-300 ease-out" enter-from-class="translate-y-4 opacity-0"
      leave-active-class="transition duration-200 ease-in" leave-to-class="translate-y-4 opacity-0"
    >
      <div v-if="showFloatingCta" class="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-6 md:hidden">
        <BaseAction size="lg" icon="lucide:arrow-down" class="pointer-events-auto shadow-lg shadow-ls-cobalt/30" @click="goToInquiry">{{ content.form.title }}</BaseAction>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import type { PartnershipOrigin } from '~/types/sirkel'

useHead({ title: 'Partnership' })
const { ui } = useConcept()
const content = computed(() => useSirkelStore().partnership)
const route = useRoute()
const formRef = ref<{ setOrigin: (_o: PartnershipOrigin) => void } | null>(null)

useHashScroll()

// Tombol melayang (HP): tampil selama bagian atas form masih di bawah layar
const inquiryEl = ref<HTMLElement | null>(null)
const { top: inquiryTop } = useElementBounding(inquiryEl)
const { height: viewportH } = useWindowSize()
const showFloatingCta = computed(() => !!inquiryEl.value && inquiryTop.value > viewportH.value - 96)
function goToInquiry() {
  inquiryEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  document.getElementById('inquiry-title')?.focus({ preventScroll: true })
}

// Prefill form dari mega menu: ?jalur=internal
function applyQuery() {
  if (route.query.jalur === 'internal')
    formRef.value?.setOrigin('internal')
}
onMounted(() => nextTick(applyQuery))
watch(() => route.query, applyQuery)
</script>
