<template>
  <EventDetail :event="event" in-hub />
</template>

<script setup lang="ts">
// Detail event komunitas tinggal di dalam hub komunitasnya, jadi navbar komunitas (Ringkasan, Kegiatan, …) tetap ada.
// Halaman /events hanya landing yang mengumpulkan event dari semua komunitas.
const route = useRoute()
const { community } = useCommunityHub()
const { eventBySlug } = useCatalog()

const found = eventBySlug(String(route.params.event))
// Hanya event milik komunitas ini
if (!found || found.communityId !== community.id)
  throw createError({ statusCode: 404, statusMessage: 'Event tidak ditemukan', fatal: true })
const event = found
useHead({ title: event.title })
</script>
