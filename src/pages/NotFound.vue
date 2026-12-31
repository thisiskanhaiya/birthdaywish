<script setup lang="ts">
import GardenArt from '../components/GardenArt.vue'
import Icon from '../components/AppIcon.vue'
</script>
<template>
  <div class="page-wrap inner-page not-found">
    <span class="eyebrow">404 · A SMALL DETOUR</span><GardenArt />
    <h1>A little lost in the daydream?</h1>
    <p>This path doesn’t lead anywhere just yet. Let’s get you back to a familiar little place.</p>
    <RouterLink to="/" class="button"
      >Find your way home <Icon name="home" :size="17"
    /></RouterLink>
  </div>
</template>
