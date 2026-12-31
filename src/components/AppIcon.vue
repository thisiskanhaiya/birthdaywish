<script setup lang="ts">
import {
  House,
  Flower2,
  BookOpen,
  Mail,
  Orbit,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  Search,
  Menu,
  X,
  Heart,
  Leaf,
  Plus,
  Copy,
  Check,
  Shuffle,
  Sun,
  Sprout,
  Send,
  ChevronLeft,
  Cloud,
  Code,
  Coffee,
  Star,
} from 'lucide-vue-next'
defineProps<{ name: string; size?: number }>()
const icons: Record<string, any> = {
  home: House,
  flower: Flower2,
  book: BookOpen,
  mail: Mail,
  orbit: Orbit,
  sparkles: Sparkles,
  arrow: ArrowUpRight,
  right: ArrowRight,
  search: Search,
  menu: Menu,
  close: X,
  heart: Heart,
  leaf: Leaf,
  plus: Plus,
  copy: Copy,
  check: Check,
  shuffle: Shuffle,
  sun: Sun,
  sprout: Sprout,
  send: Send,
  back: ChevronLeft,
  cloud: Cloud,
  code: Code,
  coffee: Coffee,
  star: Star,
}
</script>
<template>
  <component
    :is="icons[name] || Sparkles"
    :size="size || 19"
    :stroke-width="1.6"
    aria-hidden="true"
  />
</template>
