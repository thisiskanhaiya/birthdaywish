<script setup lang="ts">
import type { Post } from '../content/blogs'
import BlogArt from './BlogArt.vue'
import Icon from './AppIcon.vue'
defineProps<{ post: Post }>()
</script>
<template>
  <RouterLink :to="`/blogs/${post.slug}`" class="blog-card"
    ><BlogArt :kind="post.art" />
    <div class="blog-card-body">
      <span class="category">{{ post.category }}</span>
      <h3>{{ post.title }}</h3>
      <p>{{ post.excerpt }}</p>
      <div class="card-meta">
        <span>{{ post.minutes }} min read <span class="meta-dot">·</span> A little perspective</span
        ><Icon name="arrow" :size="18" />
      </div></div
  ></RouterLink>
</template>
