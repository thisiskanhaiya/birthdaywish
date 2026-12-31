<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { curatedWorlds, moods, type World } from '../content/worlds'
import { fetchWorlds, databaseConfigured, worldsPageSize } from '../lib/supabase'
import WorldCard from '../components/WorldCard.vue'
import Icon from '../components/AppIcon.vue'
const worlds = ref<World[]>([]),
  loading = ref(false),
  error = ref(''),
  filter = ref('All'),
  query = ref('')
const page = ref(0),
  hasMore = ref(false)
const filtered = computed(() =>
  [...curatedWorlds, ...worlds.value].filter(
    (w) =>
      (filter.value === 'All' || w.mood === filter.value) &&
      `${w.name} ${w.nickname} ${w.description}`
        .toLowerCase()
        .includes(query.value.toLowerCase().trim()),
  ),
)
async function load() {
  loading.value = true
  error.value = ''
  try {
    const batch = await fetchWorlds(page.value)
    const existing = new Set(worlds.value.map((w) => w.id))
    worlds.value.push(...batch.filter((w) => !existing.has(w.id)))
    hasMore.value = batch.length === worldsPageSize
    page.value++
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}
function clearFilters() {
  filter.value = 'All'
  query.value = ''
}
onMounted(load)
</script>
<template>
  <div class="page-wrap inner-page">
    <div class="page-title-row">
      <header class="page-heading">
        <span class="eyebrow">EVERY IMAGINATION IS ITS OWN LITTLE PLANET</span>
        <h1>So many worlds. So much wonder.</h1>
        <p>
          Somewhere, someone is dreaming up a place you’ve never been.<br />Open a little door. Read
          a story. Leave with a bit of someone else’s magic.
        </p>
      </header>
      <RouterLink to="/explore/new" class="button"
        >Create your world <Icon name="plus" :size="16"
      /></RouterLink>
    </div>
    <div class="feature-note">
      <Icon name="sparkles" :size="20" /><span
        >The first three worlds are little stories from Kanhaiya’s imagination, not visitor
        submissions.
        {{
          databaseConfigured
            ? 'Visitor worlds join them after a little care and moderation.'
            : 'Visitor worlds will appear here once the community garden is connected. You can explore the three original worlds below.'
        }}</span
      >
    </div>
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Filter worlds by mood">
        <button
          v-for="mood in ['All', ...moods]"
          :key="mood"
          :class="['filter', { selected: filter === mood }]"
          :aria-pressed="filter === mood"
          @click="filter = mood"
        >
          {{ mood === 'All' ? 'Every kind of magic' : mood }}
        </button>
      </div>
      <label class="search-box"
        ><Icon name="search" :size="17" /><input
          v-model="query"
          type="search"
          placeholder="Find a world to wander…"
          aria-label="Search worlds"
      /></label>
    </div>
    <div v-if="loading" class="loading-state" role="status">
      <Icon name="orbit" :size="29" />Finding the little planets…
    </div>
    <div v-if="error" class="form-message" role="alert">
      {{ error }}<button class="error-retry" @click="load">Try again</button>
    </div>
    <p class="results-count" aria-live="polite">
      {{ filtered.length }} little {{ filtered.length === 1 ? 'world' : 'worlds' }} waiting to be
      explored
    </p>
    <div v-if="filtered.length" class="world-grid">
      <h2 class="sr-only">Worlds to explore</h2>
      <WorldCard v-for="world in filtered" :key="world.id" :world="world" />
    </div>
    <div v-else class="empty-state">
      <Icon name="orbit" :size="40" />
      <h2>A little space for a new kind of world.</h2>
      <p>No planets match this search just yet. Try another mood, or imagine the very first one.</p>
      <button class="button secondary" @click="clearFilters">
        Find all the little worlds <Icon name="right" :size="16" />
      </button>
    </div>
    <div v-if="hasMore" class="load-more">
      <p>
        Search and mood filters cover the worlds loaded so far. There are more little planets to
        discover.
      </p>
      <button class="button secondary" :disabled="loading" @click="load">
        {{ loading ? 'Finding more little planets…' : 'Wander a little further' }}
        <Icon name="plus" :size="16" />
      </button>
    </div>
    <section class="join-banner">
      <Icon name="sprout" :size="32" />
      <div>
        <h2>A world starts with a little “what if?”</h2>
        <p>No followers, no likes, no competition. Just a little imagination, shared.</p>
      </div>
      <RouterLink to="/explore/new" class="text-link"
        >Plant your idea <Icon name="right" :size="16"
      /></RouterLink>
    </section>
  </div>
</template>
