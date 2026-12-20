<template>
  <div />
</template>

<script setup lang="ts">
// Tab Events digabung ke Kegiatan; tautan lama tetap berfungsi
definePageMeta({ redirect: to => ({ path: to.path.replace(/\/events\/?$/, '/activities'), hash: '#jadwal' }) })
</script>
