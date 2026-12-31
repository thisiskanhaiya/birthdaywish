<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { curatedWorlds, type World } from '../content/worlds'
import { fetchWorld } from '../lib/supabase'
import WorldArt from '../components/WorldArt.vue'
import Icon from '../components/AppIcon.vue'
import NotFound from './NotFound.vue'
const route = useRoute(),
  world = ref<World | null>(null),
  loading = ref(true),
  error = ref(''),
  copied = ref('')
async function load() {
  loading.value = true
  error.value = ''
  try {
    world.value =
      curatedWorlds.find((w) => w.id === route.params.id) ||
      (await fetchWorld(String(route.params.id)))
    if (world.value) {
      document.title = `${world.value.name} · Kanhaiya’s World`
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', world.value.description)
    }
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}
async function share() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = 'Link copied. A little world, ready to share.'
  } catch {
    copied.value = `Copy this link: ${window.location.href}`
  }
}
onMounted(load)
</script>
<template>
  <div v-if="loading" class="page-wrap inner-page loading-state" role="status">
    <Icon name="orbit" :size="35" />Opening a little door…
  </div>
  <div v-else-if="error" class="page-wrap inner-page">
    <p class="form-message" role="alert">
      {{ error }}<button class="error-retry" @click="load">Try again</button>
    </p>
  </div>
  <article v-else-if="world" class="page-wrap inner-page reading-page">
    <RouterLink to="/explore" class="text-link back-link"
      ><Icon name="back" :size="16" /> Back to the little planets</RouterLink
    >
    <header class="article-header">
      <span class="eyebrow"
        >{{ world.mood.toUpperCase() }} ·
        {{
          world.curated
            ? 'AN ORIGINAL WORLD BY KANHAIYA'
            : `IMAGINED BY ${world.nickname.toUpperCase()}`
        }}</span
      >
      <h1>{{ world.name }}</h1>
    </header>
    <div class="detail-world-art">
      <img
        v-if="world.illustration_url"
        :src="world.illustration_url"
        :alt="`Illustration of ${world.name}`"
      /><WorldArt v-else :id="world.id" :mood="world.mood" />
    </div>
    <p class="world-description">{{ world.description }}</p>
    <div class="world-story">{{ world.story }}</div>
    <div class="share-row">
      <button class="button secondary" @click="share">
        <Icon :name="copied ? 'check' : 'copy'" :size="16" /> Share this little world</button
      ><RouterLink to="/explore/new" class="text-link"
        >Imagine your own <Icon name="right" :size="16"
      /></RouterLink>
      <p v-if="copied" class="share-status" role="status">{{ copied }}</p>
    </div>
  </article>
  <NotFound v-else />
</template>
