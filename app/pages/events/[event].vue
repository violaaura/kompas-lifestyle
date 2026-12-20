<template>
  <EventDetail v-if="event" :event="event" />
</template>

<script setup lang="ts">
// Event tanpa komunitas (race Kompas: The Ultimate 10K Series, Borobudur Marathon) tetap di sini.
// Event komunitas pindah ke hub komunitasnya; tautan lama /events/<slug> dialihkan ke sana.
definePageMeta({
  middleware: (to) => {
    const { eventBySlug, eventPath } = useCatalog()
    const found = eventBySlug(String(to.params.event))
    const target = found ? eventPath(found) : null
    if (target && target !== to.path)
      return navigateTo({ path: target, query: to.query, hash: to.hash }, { replace: true })
  },
})

const route = useRoute()
const { eventBySlug } = useCatalog()
const event = eventBySlug(String(route.params.event))
if (!event)
  throw createError({ statusCode: 404, statusMessage: 'Event tidak ditemukan', fatal: true })
useHead({ title: event.title })
</script>
