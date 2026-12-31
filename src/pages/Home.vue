<script setup lang="ts">
import Icon from '../components/AppIcon.vue'
import GardenArt from '../components/GardenArt.vue'
import BlogCard from '../components/BlogCard.vue'
import WorldCard from '../components/WorldCard.vue'
import { posts } from '../content/blogs'
import { curatedWorlds } from '../content/worlds'
</script>
<template>
  <div class="home-page page-wrap">
    <div class="topline">
      <span><span class="status-dot" /> A QUIET LITTLE PLACE ON THE INTERNET</span
      ><span class="topline-right">Come as you are. <Icon name="sun" :size="16" /></span>
    </div>
    <section class="hero">
      <div class="hero-copy">
        <span class="handwritten welcome-scribble">oh, hello there! <span>✧</span></span>
        <h1>A little world.<br />A little wonder.<br /><em>A place to just be.</em></h1>
        <p class="hero-greeting">
          Hey, you found my little corner of the universe! <Icon name="flower" :size="17" />
        </p>
        <p>
          I’m Kanhaiya. A curious human collecting thoughts,<br class="desktop-break" />
          making things, and finding magic in the everyday.<br class="desktop-break" />
          This is my little world. There’s room for you, too.
        </p>
        <div class="hero-actions">
          <RouterLink to="/my-world" class="button"
            >Step into my world <Icon name="right" :size="17" /></RouterLink
          ><RouterLink to="/about" class="quiet-link"
            >A little about me <Icon name="arrow" :size="16"
          /></RouterLink>
        </div>
      </div>
      <div class="hero-visual">
        <span class="hero-orbit-note handwritten">somewhere between<br />daydreams & real life</span
        ><GardenArt /><span class="hero-caption"
          ><span class="sketch-arrow">↳</span> a work in progress, just like me.</span
        >
      </div>
    </section>
    <section class="welcome-note">
      <span class="note-flower">✳</span>
      <div>
        <span class="handwritten">A small note, before you wander…</span>
        <p>
          No hustle. No perfect lives. Just honest words, half-formed ideas, and the things that
          make us human.<br />Take a breath, bring your imagination, and stay a little while.
        </p>
      </div>
      <span class="note-signature handwritten">glad you’re here ♡</span>
    </section>
    <section class="section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">PAGES FROM MY NOTEBOOK</span>
          <h2>A few words, from the heart <span class="heading-spark">✧</span></h2>
        </div>
        <RouterLink to="/blogs" class="text-link"
          >All the little stories <Icon name="right" :size="16"
        /></RouterLink>
      </div>
      <div class="blog-grid">
        <BlogCard v-for="post in posts.slice(0, 3)" :key="post.slug" :post="post" />
      </div>
    </section>
    <section class="thought-strip">
      <Icon name="sparkles" :size="25" />
      <div>
        <span class="eyebrow">A LITTLE THOUGHT FOR TODAY</span>
        <blockquote>
          “You don’t have to have it all figured out to make something beautiful.”
        </blockquote>
      </div>
      <span class="handwritten">a reminder for both of us.</span>
    </section>
    <section class="section worlds-section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">IMAGINATION HAS GOOD NEIGHBOURS</span>
          <h2>Other little worlds to wander</h2>
        </div>
        <RouterLink to="/explore" class="text-link"
          >Explore all worlds <Icon name="right" :size="16"
        /></RouterLink>
      </div>
      <div class="world-grid">
        <WorldCard v-for="world in curatedWorlds" :key="world.id" :world="world" />
      </div>
    </section>
    <section class="join-banner">
      <div class="join-doodle"><Icon name="mail" :size="44" /><span>✧</span></div>
      <div>
        <span class="eyebrow">THERE’S A LITTLE SPACE WITH YOUR NAME ON IT</span>
        <h2>Every world is better with a little company.</h2>
        <p>A thought, a story, a small hello. You don’t have to be extraordinary to belong.</p>
      </div>
      <RouterLink to="/join" class="button"
        >Join my world <Icon name="right" :size="17"
      /></RouterLink>
    </section>
  </div>
</template>
