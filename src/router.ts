import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
const routes = [
  { path: '/', component: Home, meta: { title: 'A little room for wonder' } },
  {
    path: '/my-world',
    component: () => import('./pages/MyWorld.vue'),
    meta: { title: 'My little universe' },
  },
  { path: '/blogs', component: () => import('./pages/Blogs.vue'), meta: { title: 'My Blogs' } },
  {
    path: '/blogs/:slug',
    component: () => import('./pages/Article.vue'),
    meta: { title: 'From the notebook' },
  },
  { path: '/join', component: () => import('./pages/Join.vue'), meta: { title: 'Join My World' } },
  {
    path: '/explore',
    component: () => import('./pages/Explore.vue'),
    meta: { title: 'Explore Worlds' },
  },
  {
    path: '/explore/new',
    component: () => import('./pages/SubmitWorld.vue'),
    meta: { title: 'Plant your own world' },
  },
  {
    path: '/explore/:id',
    component: () => import('./pages/WorldDetail.vue'),
    meta: { title: 'A world to wander' },
  },
  {
    path: '/about',
    component: () => import('./pages/About.vue'),
    meta: { title: 'A little about me' },
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('./pages/NotFound.vue'),
    meta: { title: 'A little lost?' },
  },
]
export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, saved) => {
    if (to.path === from.path) return false
    if (saved) return saved
    return {
      top: 0,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    }
  },
})
router.afterEach((to, from) => {
  document.title = `${to.meta.title} · Kanhaiya’s World`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      'content',
      `${to.meta.title}. A cozy corner for slow thoughts, little stories, and worlds of imagination.`,
    )
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = new URL(to.path, import.meta.env.VITE_SITE_URL || window.location.origin).href
  if (to.path !== from.path) {
    setTimeout(
      () => document.querySelector<HTMLElement>('#main')?.focus({ preventScroll: true }),
      50,
    )
  }
})
