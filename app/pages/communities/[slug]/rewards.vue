<template>
  <div />
</template>

<script setup lang="ts">
// Benefits & Rewards digabung ke Keanggotaan
definePageMeta({ redirect: to => ({ path: to.path.replace(/\/rewards\/?$/, '/membership'), hash: '#benefit' }) })
</script>
