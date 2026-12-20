<template>
  <div />
</template>

<script setup lang="ts">
// Passport digabung ke Keanggotaan (satu alur: gabung → stempel → Active Member → jersey)
definePageMeta({ redirect: to => ({ path: to.path.replace(/\/passport\/?$/, '/membership'), hash: '#passport' }) })
</script>
