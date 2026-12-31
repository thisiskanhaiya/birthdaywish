<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, posts } from '../content/blogs'
import BlogCard from '../components/BlogCard.vue'
import Icon from '../components/AppIcon.vue'
const route = useRoute(),
  router = useRouter()
const query = computed({
  get: () => String(route.query.q || ''),
  set: (value) => router.replace({ query: { ...route.query, q: value || undefined } }),
})
const category = computed(() => String(route.query.category || 'All'))
const tag = computed(() => String(route.query.tag || ''))
const filtered = computed(() =>
  posts.filter(
    (p) =>
      (category.value === 'All' || p.category === category.value) &&
      (!tag.value || p.tags.includes(tag.value)) &&
      `${p.title} ${p.excerpt} ${p.tags.join(' ')}`
        .toLowerCase()
        .includes(query.value.toLowerCase().trim()),
  ),
)
function selectCategory(value: string) {
  router.replace({ query: { ...route.query, category: value === 'All' ? undefined : value } })
}
function clear() {
  router.replace({ query: {} })
}
</script>
<template>
  <div class="page-wrap inner-page">
    <header class="page-heading">
      <span class="eyebrow">THOUGHTS, COLLECTED ALONG THE WAY</span>
      <h1>Pages from my notebook.</h1>
      <p>
        A little life. A little technology. A few stories that wouldn’t leave me alone.<br />Not
        lessons from someone who has figured it out. Notes from someone who’s still learning.
      </p>
      <span class="handwritten">read slowly. there’s no rush here.</span>
    </header>
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Blog categories">
        <button
          v-for="c in ['All', ...categories]"
          :key="c"
          :class="['filter', { selected: category === c }]"
          :aria-pressed="category === c"
          @click="selectCategory(c)"
        >
          {{ c === 'All' ? 'All the stories' : c }}
        </button>
      </div>
      <label class="search-box"
        ><Icon name="search" :size="17" /><input
          v-model="query"
          type="search"
          placeholder="Find a little something…"
          aria-label="Search blog posts"
      /></label>
    </div>
    <p class="results-count" aria-live="polite">
      {{ filtered.length }} {{ filtered.length === 1 ? 'story' : 'stories' }} to settle into
      <button v-if="tag" class="tag" @click="clear">#{{ tag }} × clear</button>
    </p>
    <div v-if="filtered.length" class="blog-grid full-blog-grid">
      <h2 class="sr-only">Stories from the notebook</h2>
      <BlogCard v-for="post in filtered" :post="post" :key="post.slug" />
    </div>
    <div v-else class="empty-state">
      <Icon name="book" :size="38" />
      <h2>That page hasn’t been written yet.</h2>
      <p>
        No stories match this little search. Try a different word, or wander through the whole
        notebook.
      </p>
      <button class="button secondary" @click="clear">
        Open the whole notebook <Icon name="right" :size="16" />
      </button>
    </div>
  </div>
</template>
