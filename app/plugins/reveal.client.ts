// v-reveal (atau v-reveal:image untuk sapuan gambar): elemen muncul halus saat masuk layar (sekali). Nilai opsional = jeda dalam ms untuk efek bertahap.
// Tanpa IntersectionObserver atau dengan prefers-reduced-motion, elemen langsung tampil (lihat .kl-reveal di main.css).
export default defineNuxtPlugin((nuxtApp) => {
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add('is-shown')
            io?.unobserve(en.target)
          }
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    : null

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    mounted(el, binding) {
      el.classList.add(binding.arg === 'image' ? 'kl-reveal-img' : 'kl-reveal')
      if (binding.value)
        el.style.setProperty('--kl-reveal-delay', `${binding.value}ms`)
      if (io)
        io.observe(el)
      else
        el.classList.add('is-shown')
    },
    unmounted(el) {
      io?.unobserve(el)
    },
  })
})
