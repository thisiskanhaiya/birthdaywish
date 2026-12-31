<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { posts, formatDate } from '../content/blogs'
import BlogArt from '../components/BlogArt.vue'
import BlogCard from '../components/BlogCard.vue'
import Icon from '../components/AppIcon.vue'
import NotFound from './NotFound.vue'
const route = useRoute(),
  post = computed(() => posts.find((p) => p.slug === route.params.slug)),
  related = computed(() =>
    posts
      .filter((p) => p.slug !== post.value?.slug)
      .sort(
        (a, b) =>
          Number(b.category === post.value?.category) - Number(a.category === post.value?.category),
      )
      .slice(0, 2),
  )
watchEffect(() => {
  if (post.value) {
    document.title = `${post.value.title} · Kanhaiya’s World`
    document.querySelector('meta[name="description"]')?.setAttribute('content', post.value.excerpt)
  }
})
</script>
<template>
  <article v-if="post" class="page-wrap inner-page reading-page">
    <RouterLink to="/blogs" class="text-link back-link"
      ><Icon name="back" :size="16" /> Back to the notebook</RouterLink
    >
    <header class="article-header">
      <span class="category">{{ post.category }}</span>
      <h1>{{ post.title }}</h1>
      <div class="article-meta">
        <span>Words by Kanhaiya</span><span>·</span
        ><time :datetime="post.date">{{ formatDate(post.date) }}</time
        ><span>·</span><span>{{ post.minutes }} min read</span>
      </div>
    </header>
    <div class="article-hero"><BlogArt :kind="post.art" /></div>
    <div class="article-body">
      <section v-for="(part, i) in post.body" :key="i">
        <h2 v-if="part.heading">{{ part.heading }}</h2>
        <p>{{ part.text }}</p>
      </section>
    </div>
    <p class="handwritten article-signoff">thanks for spending a little time with my thoughts. ♡</p>
    <div class="tags">
      <RouterLink
        v-for="tag in post.tags"
        :key="tag"
        :to="{ path: '/blogs', query: { tag } }"
        class="tag"
        >#{{ tag }}</RouterLink
      >
    </div>
    <section class="related">
      <span class="eyebrow">IF YOU’D LIKE TO STAY A LITTLE LONGER</span>
      <h2>A couple more pages</h2>
      <div class="blog-grid"><BlogCard v-for="p in related" :key="p.slug" :post="p" /></div>
    </section>
  </article>
  <NotFound v-else />
</template>
