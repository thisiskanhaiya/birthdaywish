<script setup lang="ts">
import GardenArt from './GardenArt.vue'
defineProps<{ id: string; mood: string }>()
</script>
<template>
  <svg
    v-if="id === 'the-moonlit-library'"
    class="world-art"
    viewBox="0 0 440 250"
    fill="none"
    role="img"
    aria-label="An illustrated moonlit library on a little lavender planet"
  >
    <g stroke-linecap="round" stroke-linejoin="round">
      <path
        d="M63 154C36 76 127 23 215 43c96-44 189 25 166 113-17 64-117 72-189 59-72 13-116-12-129-61Z"
        fill="#dcd6e8"
      />
      <path
        d="M291 45c-22 25 0 59 27 49-10 31-63 16-61-17 0-16 14-30 34-32Z"
        fill="#e9dfae"
        stroke="#b7a77d"
      />
      <g stroke="#a59ab5">
        <path
          d="M99 72v12m-6-6h12m233 60v12m-6-6h12M204 29v10m-5-5h10M134 44v8m-4-4h8M354 73v8m-4-4h8"
        />
      </g>
      <ellipse cx="219" cy="214" rx="131" ry="18" fill="#cbc2d4" stroke="#a497b2" />
      <path d="M151 199V106l70-44 70 44v96Z" fill="#ece3d0" stroke="#8b7c76" stroke-width="1.5" />
      <path
        d="m139 111 81-59 82 59-11 9-71-50-71 50Z"
        fill="#a496b6"
        stroke="#887b9c"
        stroke-width="1.5"
      />
      <path d="M202 201v-37c0-24 37-24 37 0v37" fill="#b2a7bd" stroke="#8e819c" />
      <path d="M166 121h24v34h-24Zm85 0h24v34h-24Z" fill="#dfce92" stroke="#9c8c6f" />
      <path d="M178 121v34m-12-17h24m73-17v34m-12-17h24" stroke="#9c8c6f" />
      <path d="M165 173h25v20h-25Zm86 0h25v20h-25Z" fill="#d5c9b6" stroke="#a1947c" />
      <path
        d="M170 175v16m5-16v16m6-16v16m75-16v16m5-16v16m6-16v16"
        stroke="#9b8aa5"
        stroke-width="3"
      />
      <circle cx="220" cy="101" r="13" fill="#e4d292" stroke="#a59676" />
      <path d="M220 90v22m-10-11h20" stroke="#a59676" />
      <path d="M188 211h64m-55-8h46" stroke="#a99e86" stroke-width="3" />
      <path
        d="M116 207v-53m0 25-14-12m14 0 12-14m193 53v-37m0 17 12-12m-12 4-10-8"
        stroke="#999782"
        stroke-width="2"
      />
      <path
        d="M105 183c-28-6-20-34-5-32-12-23 15-37 26-18 25-3 30 27 10 33 15 17-10 27-20 19Z"
        fill="#c0b5cb"
        stroke="#a195ae"
      />
      <path
        d="M308 171c-16-14 0-38 15-29 15-10 29 13 14 22 8 18-18 22-29 7Z"
        fill="#bfb2cb"
        stroke="#9c8aaa"
      />
      <path d="M224 209c-15 11 17 11 6 23" stroke="#e7dfc7" stroke-width="9" />
      <g fill="#e9dcac">
        <circle cx="79" cy="126" r="2" />
        <circle cx="318" cy="120" r="2" />
        <circle cx="146" cy="91" r="2" />
      </g>
    </g></svg
  ><svg
    v-else-if="id === 'the-cloud-post-office'"
    class="world-art"
    viewBox="0 0 440 250"
    fill="none"
    role="img"
    aria-label="An illustrated peach post office floating on a cloud"
  >
    <g stroke-linecap="round" stroke-linejoin="round">
      <circle cx="235" cy="119" r="96" fill="#eddfcb" />
      <circle cx="308" cy="65" r="26" fill="#e3d09b" />
      <path
        d="M84 192c-24-28 4-50 27-38-6-35 38-57 62-34 17-31 58-25 66 3 34-13 62 8 59 31 35-15 68 13 49 38 38 16 13 42-22 36-52 24-190 21-237-2-30-1-43-25-4-34Z"
        fill="#fbf8ec"
        stroke="#bcbaa4"
        stroke-width="1.4"
      />
      <path d="M164 183V98l54-35 58 35v86Z" fill="#e1c7b2" stroke="#aa8d7b" stroke-width="1.5" />
      <path
        d="m152 101 66-48 71 48-10 8-61-41-57 41Z"
        fill="#b9aec4"
        stroke="#9b8ea9"
        stroke-width="1.5"
      />
      <path d="M200 183v-40c0-23 30-23 30 0v40Z" fill="#d3c9df" stroke="#988ba5" />
      <path d="M175 113h18v22h-18Zm64 0h22v22h-22Z" fill="#f2e3ae" stroke="#a99b7e" />
      <path d="M184 113v22m-9-11h18m57-11v22m-11-11h22" stroke="#a99b7e" />
      <path d="M189 87h57v16h-57Z" fill="#f6edda" stroke="#b3a183" />
      <path d="m210 91 8 6 8-6m-16 0h16v9h-16Z" stroke="#9f9477" />
      <path d="M292 194v-42c0-17 25-17 25 0v42Z" fill="#bd8e86" stroke="#9f746e" />
      <path d="M298 157h13" stroke="#8d665f" stroke-width="3" />
      <path d="M304 143v-21m0 0h15l-3 8h-12" stroke="#a58c7c" fill="#e0c28e" />
      <path d="m95 106 32-13 13 29-32 14Z" fill="#f9f0d9" stroke="#b8a68b" />
      <path d="m96 107 22 8 9-20m-10 21-9 18m13-19 17 6" stroke="#b8a68b" />
      <path d="m318 94 27-5 5 22-27 7Z" fill="#f9f0d9" stroke="#b8a68b" />
      <path d="m319 95 15 9 10-13" stroke="#b8a68b" />
      <path
        d="M98 80c6-8 17-10 27-9m208 57c14 0 25-5 28-14M138 219c19 9 40 10 58 9"
        stroke="#c2bfa9"
        stroke-width="1.3"
      />
      <g stroke="#b7a17c"><path d="M131 52v12m-6-6h12m209 119v10m-5-5h10m-80-144v10m-5-5h10" /></g>
    </g></svg
  ><GardenArt
    v-else
    :variant="mood === 'Dreamy' ? 'night' : mood === 'Nostalgic' ? 'peach' : 'garden'"
    compact
  />
</template>
