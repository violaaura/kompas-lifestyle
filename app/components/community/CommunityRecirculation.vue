<template>
  <!-- Resirkulasi keluar hub: komunitas lain (sesuai minat tersimpan) + kegiatan terdekat dari komunitas lain -->
  <!-- Tidak tampil kalau tidak ada isinya (MVP: satu komunitas) -->
  <section v-if="others.length || nextElsewhere.length" class="border-t border-kl-ink/10 bg-kl-sand/60">
    <div class="space-y-12 py-12 md:py-14" :class="[ui.container]">
      <div v-if="others.length">
        <BaseSectionHead title="Komunitas lain yang mungkin kamu suka" :link-to="to(communitiesPath)" link-label="Semua komunitas" />
        <div class="-mt-4 grid gap-2 md:grid-cols-2">
          <CommunityCard v-for="c in others" :key="c.id" :community="c" layout="row" @join="joinId = $event" />
        </div>
      </div>
      <div v-if="nextElsewhere.length">
        <BaseSectionHead title="Sebentar lagi di komunitas lain" :link-to="to('/events')" link-label="Kalender" />
        <div class="-mt-4">
          <EventCard v-for="e in nextElsewhere" :key="e.id" :event="e" layout="row" />
        </div>
      </div>
    </div>
    <CommunityJoinDialog v-if="joinId" :community="communityById(joinId)!" :open="!!joinId" @close="joinId = null" />
  </section>
</template>

<script setup lang="ts">
import type { Community, InterestId } from '~/types/lifestyle'

interface Props {
  community: Community
}
const props = defineProps<Props>()
const { ui, to } = useConcept()
const { activeCommunities, upcomingEvents, communityById, communitiesPath } = useCatalog()
const picked = useLocalStorage<InterestId[]>('kl-interests', [])
const joinId = ref<string | null>(null)

// Minat yang sama dengan komunitas ini atau minat tersimpan didahulukan
const score = (c: Community) => (c.interest === props.community.interest ? 2 : 0) + (picked.value.includes(c.interest) ? 1 : 0)
const others = computed(() => activeCommunities.filter(c => c.id !== props.community.id).sort((a, b) => score(b) - score(a)).slice(0, 4))
const nextElsewhere = computed(() => upcomingEvents.filter(e => e.communityId && e.communityId !== props.community.id && !e.dateTba).slice(0, 2))
</script>
