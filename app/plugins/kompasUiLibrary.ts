import UiLibrary from '@kompasid/ui-library'
import '@kompasid/ui-library/dist/style.css'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(UiLibrary)
})
