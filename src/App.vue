<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Icon from './components/AppIcon.vue'
import { useFocusTrap } from './lib/focus'
const route = useRoute(),
  open = ref(false),
  surprise = ref(''),
  noteIndex = ref(-1)
const sidebar = ref<HTMLElement | null>(null),
  surpriseDialog = ref<HTMLElement | null>(null),
  surpriseOpen = computed(() => Boolean(surprise.value))
useFocusTrap(sidebar, open)
useFocusTrap(surpriseDialog, surpriseOpen)
const nav = [
  { to: '/', name: 'Home', icon: 'home' },
  { to: '/my-world', name: 'Kanhaiya’s World', icon: 'flower' },
  { to: '/blogs', name: 'My Blogs', icon: 'book' },
  { to: '/join', name: 'Join My World', icon: 'mail' },
  { to: '/explore', name: 'Explore Worlds', icon: 'orbit' },
  { to: '/about', name: 'About Me', icon: 'sparkles' },
]
const notes = [
  'You don’t have to bloom every single day. Rest is part of growing, too.',
  'Somewhere, someone is having their favourite day. Yours is coming.',
  'Make something just because it makes you happy. That’s enough.',
  'A tiny adventure: look out of your window and find three beautiful things.',
  'Your pace is a perfectly good pace. Keep a little room for wonder.',
]
function surpriseMe() {
  open.value = false
  noteIndex.value = (noteIndex.value + 1) % notes.length
  surprise.value = notes[noteIndex.value] ?? ''
}
watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
watch([open, surpriseOpen], ([drawer, dialog]) => {
  document.body.style.overflow = drawer || dialog ? 'hidden' : ''
})
</script>
<template>
  <a class="skip-link" href="#main">Skip to the little universe</a>
  <header class="mobile-header" :inert="surpriseOpen || undefined">
    <RouterLink to="/" class="mobile-brand"
      ><img src="/favicon.svg" alt="" width="33" height="33" /> Kanhaiya’s World</RouterLink
    ><button
      class="icon-button"
      :aria-expanded="open"
      aria-controls="sidebar"
      :aria-label="open ? 'Close navigation' : 'Open navigation'"
      @click="open = !open"
    >
      <Icon :name="open ? 'close' : 'menu'" />
    </button>
  </header>
  <button v-if="open" class="nav-backdrop" aria-label="Close navigation" @click="open = false" />
  <aside
    id="sidebar"
    aria-label="Notebook navigation"
    ref="sidebar"
    :class="['sidebar', { open }]"
    @keydown.esc="open = false"
    :inert="surpriseOpen || undefined"
  >
    <RouterLink to="/" class="brand" aria-label="Kanhaiya’s World home"
      ><div class="brand-mark">
        <img src="/favicon.svg" alt="" width="60" height="60" /><span>✧</span>
      </div>
      <span>Kanhaiya’s<br /><em>World</em><small>A LITTLE ROOM FOR WONDER</small></span></RouterLink
    >
    <div class="nav-label">MAKE YOURSELF AT HOME</div>
    <nav aria-label="Main navigation">
      <RouterLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        :class="[
          'nav-item',
          { active: item.to === '/' ? route.path === '/' : route.path.startsWith(item.to) },
        ]"
        ><Icon :name="item.icon" /><span>{{ item.name }}</span
        ><span class="nav-dot">•</span></RouterLink
      >
    </nav>
    <div class="sidebar-note">
      <span class="tiny-star">✧</span>
      <p>“A little less rush.<br />A little more wonder.”</p>
      <span class="handwritten">that’s the plan.</span>
    </div>
    <div class="sidebar-bottom">
      <button class="surprise-button" @click="surpriseMe">
        <Icon name="shuffle" :size="16" /> A little surprise <span>↗</span>
      </button>
      <div class="made-with">Made with care & a cup of chai <Icon name="coffee" :size="12" /></div>
      <span class="copyright">© {{ new Date().getFullYear() }} Kanhaiya’s World</span>
    </div>
  </aside>
  <div class="site-content" :inert="open || surpriseOpen || undefined">
    <main id="main" tabindex="-1">
      <RouterView v-slot="{ Component }"
        ><Transition name="page" mode="out-in"
          ><component :is="Component" :key="route.path" /></Transition
      ></RouterView>
    </main>
    <footer class="footer">
      <span>A little corner of the internet. A whole lot of heart.</span
      ><span>Stay curious. Be kind. <Icon name="flower" :size="15" /></span>
    </footer>
  </div>
  <button
    class="companion"
    :inert="open || surpriseOpen || undefined"
    aria-label="A word from Pip, your little companion"
    @click="surpriseMe"
  >
    <span class="pip"><i></i><i></i><b>ᴗ</b></span
    ><span class="companion-tooltip">A little company?</span>
  </button>
  <div
    v-if="surprise"
    class="modal-backdrop"
    @click.self="surprise = ''"
    @keydown.esc="surprise = ''"
    role="presentation"
  >
    <section
      ref="surpriseDialog"
      class="surprise-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="surprise-title"
    >
      <button
        class="modal-close icon-button"
        aria-label="Close little surprise"
        @click="surprise = ''"
      >
        <Icon name="close" /></button
      ><Icon name="sparkles" :size="35" /><span class="eyebrow"
        >A SMALL NOTE FROM THE UNIVERSE</span
      >
      <h2 id="surprise-title">{{ surprise }}</h2>
      <p class="handwritten">a little reminder, just for you ♡</p>
      <button class="button secondary" @click="surpriseMe">
        One more little thought <Icon name="shuffle" :size="16" />
      </button>
    </section>
  </div>
</template>
