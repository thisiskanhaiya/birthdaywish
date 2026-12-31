<script setup lang="ts">
import type { World } from '../content/worlds'
import WorldArt from './WorldArt.vue'
import Icon from './AppIcon.vue'
defineProps<{ world: World }>()
</script>
<template>
  <RouterLink :to="`/explore/${world.id}`" class="world-card"
    ><div :class="['world-picture', world.mood.toLowerCase()]">
      <img
        v-if="world.illustration_url"
        :src="world.illustration_url"
        :alt="`Illustration of ${world.name}`"
        loading="lazy"
      /><WorldArt v-else :id="world.id" :mood="world.mood" /><span class="mood-badge">{{
        world.mood
      }}</span>
    </div>
    <div class="world-card-body">
      <span class="eyebrow">{{
        world.curated ? 'FROM KANHAIYA’S IMAGINATION' : `A WORLD BY ${world.nickname}`
      }}</span>
      <h3>{{ world.name }}</h3>
      <p>{{ world.description }}</p>
      <span class="text-link">Step inside <Icon name="right" :size="16" /></span></div
  ></RouterLink>
</template>
