<script setup lang="ts">
import { ref, nextTick } from 'vue'
import GardenArt from '../components/GardenArt.vue'
import Icon from '../components/AppIcon.vue'
const selected = ref<number | null>(null),
  note = ref<HTMLElement | null>(null)
const areas = [
  {
    name: 'Dreams',
    icon: 'cloud',
    label: 'THE THINGS THAT KEEP ME LOOKING UP',
    text: 'A tiny home with a reading corner. Building something that makes a stranger smile. Learning to turn a half-formed idea into a real, useful thing.\n\nMy dreams aren’t always big. Some are as small as a quiet morning with nowhere urgent to be. I’m learning that those count, too.',
  },
  {
    name: 'Memories',
    icon: 'heart',
    label: 'SMALL MOMENTS, KEPT SAFE',
    text: 'Chai that went cold during a good conversation. The relief of fixing a bug after hours of trying. Rain arriving just as the day needed a fresh start.\n\nThis corner is for the ordinary things that become precious when you look back. Not a highlight reel. Just a few little reminders that I was here, paying attention.',
  },
  {
    name: 'Thoughts',
    icon: 'book',
    label: 'A FEW UNFINISHED SENTENCES',
    text: 'What if being present is more important than being impressive? What if a peaceful life is not a small ambition?\n\nI don’t come here to have all the answers. I come here to ask better questions. Sometimes writing a thought down is enough to make a little room around it.',
  },
  {
    name: 'Curiosity',
    icon: 'sparkles',
    label: 'WHAT HAPPENS IF…?',
    text: 'How does a browser turn a few lines of code into something you can touch? Why can a particular song bring back a whole afternoon? What would the internet look like if more of it felt handmade?\n\nI like pulling on little threads. Sometimes they lead to a project. Sometimes they just make the world a more interesting place to live.',
  },
  {
    name: 'Things I love',
    icon: 'flower',
    label: 'A VERY INCOMPLETE COLLECTION',
    text: 'The smell of rain. Quiet playlists. A really clear explanation. Warm chai. Websites with personality. People who are kind when nobody is keeping score.\n\nAnd little details: a thoughtful error message, a note in the margin, a flower growing where no one planted it. Ordinary magic, everywhere.',
  },
  {
    name: 'Things I’m building',
    icon: 'code',
    label: 'FROM LITTLE IDEAS TO REAL THINGS',
    text: 'This world is one of them: a place for thoughts, stories, and imagination, built with Vue and a lot of care.\n\nI’m also exploring how software can be more reliable and more considerate. Small experiments in frontend design, automation, and making technology feel less like a machine and more like a helping hand.',
  },
]
async function reveal(i: number) {
  selected.value = i
  await nextTick()
  note.value?.focus({ preventScroll: true })
  note.value?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'nearest',
  })
}
</script>
<template>
  <div class="page-wrap inner-page">
    <header class="page-heading">
      <span class="eyebrow">A MAP OF THE THINGS INSIDE MY HEAD</span>
      <h1>Welcome to my little world.</h1>
      <p>
        Not everything here is finished. Some things are still growing.<br />Pick a little corner,
        open a door, and see what you find.
      </p>
      <span class="handwritten">no wrong turns. just little discoveries. ↴</span>
    </header>
    <div class="world-map">
      <GardenArt /><button
        v-for="(area, i) in areas"
        :key="area.name"
        class="map-point"
        :aria-expanded="selected === i"
        aria-controls="world-note"
        @click="reveal(i)"
      >
        <Icon :name="area.icon" :size="17" />{{ area.name }}<Icon name="plus" :size="12" /></button
      ><span class="map-caption">a small universe, still becoming.</span>
    </div>
    <section
      v-if="selected !== null"
      id="world-note"
      ref="note"
      tabindex="-1"
      class="world-note"
      aria-live="polite"
    >
      <button class="icon-button" aria-label="Close this corner" @click="selected = null">
        <Icon name="close" :size="17" /></button
      ><span class="eyebrow">{{ areas[selected]!.label }}</span>
      <h2>{{ areas[selected]!.name }}</h2>
      <p>{{ areas[selected]!.text }}</p>
      <RouterLink v-if="selected === 2" to="/blogs" class="text-link" style="margin-top: 18px"
        >More thoughts from the notebook <Icon name="right" :size="16"
      /></RouterLink>
    </section>
    <section class="join-banner">
      <Icon name="orbit" :size="35" />
      <div>
        <h2>What does your little world look like?</h2>
        <p>There’s always room for another kind of magic.</p>
      </div>
      <RouterLink to="/explore/new" class="button"
        >Create your world <Icon name="plus" :size="16"
      /></RouterLink>
    </section>
  </div>
</template>
