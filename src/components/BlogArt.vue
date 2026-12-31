<script setup lang="ts">
defineProps<{ kind: string }>()
</script>
<template>
  <div :class="['blog-art', kind]" aria-hidden="true">
    <svg viewBox="0 0 300 170" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g v-if="kind === 'tea'" stroke="#837963" stroke-width="1.6">
        <ellipse cx="150" cy="132" rx="63" ry="8" fill="#dfd5b8" stroke="none" />
        <path d="M115 82h69l-8 39c-3 15-48 15-53 0Z" fill="#efead8" />
        <path d="M184 87c36-8 31 33-5 27" />
        <path
          d="M126 82c-4-12 14-14 8-27m17 23c-9-16 17-18 7-34m15 33c-6-11 11-13 7-23"
          stroke="#ada48c"
        />
        <ellipse cx="149" cy="82" rx="34" ry="5" fill="#bca180" />
        <path d="M79 127v-23m0 13-10-8m10 1 8-12" stroke="#998ba7" />
        <path d="m211 55 3-7 2 7 7 3-7 2-2 7-3-7-7-2Z" fill="#d6c17f" stroke="none" />
      </g>
      <g v-else-if="kind === 'code'" stroke="#7e7b87" stroke-width="1.6">
        <rect x="91" y="45" width="119" height="79" rx="5" fill="#f5f0e5" />
        <path d="M98 52h105v64H98Z" fill="#d8d2df" />
        <path
          d="m134 73-13 12 13 12m30-24 13 12-13 12m-13-30-8 35"
          stroke="#77738c"
          stroke-width="2"
        />
        <path d="m91 124-16 12c-3 5 5 7 9 7h136c7 0 11-4 7-7l-17-12Z" fill="#e9e2d3" />
        <path
          d="M212 102c12-19 25-19 27-4-16 0-22 10-23 24m0-15c-14-17-19-5-4 3"
          stroke="#998ba9"
        />
        <path d="M212 121h19l-3 18h-13Z" fill="#c5b1bc" />
      </g>
      <g v-else-if="kind === 'flowers'" stroke="#9386a2" stroke-width="1.5">
        <path d="M151 137V67m-5 65-28-46m39 47 27-54m-31 36 23-12m-29 3-22-4" />
        <g fill="#ccb4cb" stroke="#9c819e">
          <path d="M151 74c-30-1-22-30-12-19l9 6 7-17 9 14 9-4c15 17-6 27-22 20Z" />
          <path d="M117 90c-23 3-25-22-12-16l6 2 4-14 9 10 7-4c10 12-3 22-14 22Z" />
        </g>
        <path
          d="M183 85c-22-5-18-26-8-20l7 6 8-13 4 14 8-2c7 12-8 19-19 15Z"
          fill="#d8c68c"
          stroke="#ac9c71"
        />
        <path d="m129 119 9 32h32l9-32Z" fill="#e7d7c0" stroke="#af9b80" />
        <path d="m90 50 3-6 3 6 6 3-6 2-3 7-3-7-6-2Z" fill="#ded099" stroke="none" />
      </g>
      <g v-else stroke="#978aa5" stroke-width="1.7">
        <path
          d="M150 126V69m0 33c-35 2-48-28-40-30 27-4 40 17 40 30Zm0-15c3-35 41-44 43-35-2 27-29 39-43 35Z"
          fill="#cfc5db"
        />
        <path d="m127 125 8 25h31l8-25Z" fill="#dec8ad" stroke="#aa9476" />
        <path d="m108 48 2-7 3 7 7 2-7 3-3 7-2-7-7-3Z" fill="#dbc88a" stroke="none" />
      </g>
    </svg>
  </div>
</template>
