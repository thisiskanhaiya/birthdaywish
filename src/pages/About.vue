<script setup lang="ts">
import Icon from '../components/AppIcon.vue'
import GardenArt from '../components/GardenArt.vue'
import { MessageCircle } from 'lucide-vue-next'

const whatsappMessage =
  'Hey Kanhaiya! Just visited your little world, and I think our wavelengths matched! Thought I’d leave a little hello. 🌷'
const whatsappUrl = `https://wa.me/919552513980?text=${encodeURIComponent(whatsappMessage)}`
</script>
<template>
  <div class="page-wrap inner-page">
    <section class="about-intro">
      <div>
        <span class="eyebrow">THE HUMAN BEHIND THIS LITTLE PLACE</span>
        <h1>Hi, I’m Kanhaiya.<br /><em style="color: var(--accent)">Still figuring it out.</em></h1>
        <p>
          I like technology. I like stories. And I really like the moments where the two meet and
          make something feel a little more human.
        </p>
        <p>
          This isn’t a polished version of my life. It’s a place for the thoughts I’m collecting,
          the things I’m learning, and the quiet joys I don’t want to rush past.
        </p>
        <span class="handwritten">a curious mind. a soft spot for little things.</span>
      </div>
      <GardenArt />
    </section>
    <div class="about-sections">
      <section class="about-piece">
        <Icon name="coffee" :size="28" />
        <h2>The everyday kind of magic</h2>
        <p>
          A good cup of chai. A conversation that wanders. The smell of rain. Finding the right
          words for something I’ve felt but couldn’t quite explain. I’m trying to notice more of
          these things.
        </p>
        <div class="interests">
          <span>Slow mornings</span><span>Little stories</span><span>Ordinary kindness</span>
        </div>
      </section>
      <section class="about-piece">
        <Icon name="code" :size="28" />
        <h2>A little logic, a little feeling</h2>
        <p>
          I’m drawn to the craft of software: making interfaces feel thoughtful, understanding how
          things work, and testing the details that are easy to miss. Good code and a little empathy
          make a lovely team.
        </p>
        <div class="interests">
          <span>Web development</span><span>Test automation</span><span>Human-centered design</span>
        </div>
      </section>
      <section class="about-piece">
        <Icon name="sprout" :size="28" />
        <h2>A journey, not a straight line</h2>
        <p>
          My path is still being made. I learn by trying, getting a little stuck, and trying again.
          This website began as an experiment in sharing thoughts about life and technology. It’s
          slowly becoming a home for a bigger imagination.
        </p>
      </section>
      <section class="about-piece">
        <Icon name="heart" :size="28" />
        <h2>Why a little world?</h2>
        <p>
          The internet can be loud. I wanted to make somewhere that isn’t. A place where you can
          read without rushing, share without performing, and be reminded that being a person is
          already quite an interesting thing to be.
        </p>
      </section>
    </div>
    <div class="about-bottom">
      <p>“No hustle culture. No show-off. Just a little room to be human.”</p>
      <a
        :href="whatsappUrl"
        class="button secondary"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Leave a little hello on WhatsApp (opens in a new tab)"
      >
        Leave a little hello on WhatsApp
        <MessageCircle :size="17" :stroke-width="1.6" aria-hidden="true" />
      </a>
    </div>
  </div>
</template>
