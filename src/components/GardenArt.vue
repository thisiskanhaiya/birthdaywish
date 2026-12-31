<script setup lang="ts">
import { useId } from 'vue'
withDefaults(defineProps<{ variant?: string; compact?: boolean }>(), {
  variant: 'garden',
  compact: false,
})
const id = useId().replace(/:/g, '')
</script>
<template>
  <svg
    :class="['garden-art', variant, { compact }]"
    viewBox="0 0 600 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="
      variant === 'night'
        ? 'A little moonlit cottage under a sky full of stars'
        : 'A hand-drawn garden with a little cottage, friendly rabbit, and flowering trees'
    "
  >
    <defs>
      <pattern :id="id + 'dots'" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="3" r=".5" fill="#6e795f" opacity=".16" />
      </pattern>
      <filter :id="id + 'paper'">
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer><feFuncA type="linear" slope=".08" /></feComponentTransfer>
        <feBlend in="SourceGraphic" mode="multiply" />
      </filter>
    </defs>
    <g :filter="`url(#${id}paper)`" stroke-linecap="round" stroke-linejoin="round">
      <path
        class="sky-blob"
        d="M90 234C54 144 132 45 237 50C321 7 454 62 499 137C565 235 480 312 365 330C220 350 105 326 90 234Z"
        fill="#eeeee2"
      />
      <g class="art-stars" stroke="#b3a16c" stroke-width="1.8">
        <path d="M144 82v16m-8-8h16M451 73v14m-7-7h14M509 173v12m-6-6h12M328 34v10m-5-5h10" />
        <path d="m204 53 3 6 6 2-6 2-3 6-2-6-6-2 6-2Z" fill="#e3cb81" />
        <path d="m486 111 3 7 6 2-6 2-3 7-2-7-6-2 6-2Z" fill="#e3cb81" />
      </g>
      <g stroke="#aeb7a0" stroke-width="1.3" fill="#faf9f1">
        <path
          d="M191 116c-19 2-19-14-7-17-3-14 19-21 25-8 18-10 29 10 19 18 15 9-19 13-37 7ZM368 95c-19 1-23-12-8-16-1-13 17-19 23-6 18-5 27 12 15 17 7 10-21 9-30 5Z"
        />
      </g>
      <circle cx="399" cy="138" r="30" fill="#e6d491" opacity=".8" />
      <path
        d="M61 322C130 285 188 304 246 289C327 261 419 284 533 315C565 342 453 378 315 375C171 382 62 358 61 322Z"
        fill="#d7dec4"
        stroke="#849675"
        stroke-width="1.5"
      />
      <path d="M71 338C162 377 438 392 526 332" stroke="#97a783" stroke-width="1.2" />
      <path
        d="M301 296C269 314 342 326 306 341C280 354 252 359 251 373L335 375C324 354 379 349 355 333C334 319 324 310 334 301"
        fill="#ede7d3"
        stroke="#c1b99d"
      />
      <path
        d="M183 273V158M183 205l-42-39M183 221l44-41M177 244l-44-14"
        stroke="#8b876c"
        stroke-width="9"
      />
      <path
        d="M110 214C66 197 92 163 106 159C83 125 120 100 143 113C144 79 193 79 207 111C246 94 269 133 246 153C273 182 232 215 208 204C182 238 130 236 110 214Z"
        fill="#b4c39b"
        stroke="#7d936d"
        stroke-width="1.6"
      />
      <path
        d="M112 210C144 225 191 223 206 198M110 146c3-15 15-21 27-18M159 105c9-10 28-8 34 5M220 132c15 7 15 21 8 29"
        stroke="#849b71"
        stroke-width="1.3"
      />
      <path
        d="M144 177c22 13 52 10 73-3M133 192c19 10 37 10 47 4"
        stroke="#cbd5b4"
        stroke-width="2"
      />
      <circle cx="131" cy="154" r="5" fill="#d5af8f" />
      <circle cx="200" cy="135" r="5" fill="#d5af8f" />
      <circle cx="211" cy="191" r="5" fill="#d5af8f" />
      <path
        d="M278 294V211L335 167 396 214V299Z"
        fill="#f0e6ce"
        stroke="#827967"
        stroke-width="1.8"
      />
      <path
        d="m263 217 71-65 77 65-12 10-65-54-61 54Z"
        fill="#b4a0bd"
        stroke="#81718b"
        stroke-width="1.8"
      />
      <path
        d="m277 210 58-51 65 56M292 197l14 10m0-23 14 11m0-23 14 11m13-6 11-9m2 22 11-9m2 22 12-9"
        stroke="#96849e"
        stroke-width="1.2"
      />
      <path d="M372 174v-32h17v47" fill="#dbceb8" stroke="#827967" stroke-width="1.5" />
      <path d="M369 141h22v7h-22Z" fill="#b8ad9b" stroke="#827967" />
      <path d="M379 127c-15-11 11-13-1-25m9 19c-8-9 11-10 4-19" stroke="#c3c3af" stroke-width="2" />
      <path
        d="M320 298v-40c0-24 32-24 32 0v42"
        fill="#8b9d7b"
        stroke="#667b5a"
        stroke-width="1.5"
      />
      <path d="M335 242v54" stroke="#b7c3a1" />
      <circle cx="345" cy="273" r="2" fill="#e6d299" />
      <path
        d="M287 238h24v26h-24ZM365 238h23v26h-23Z"
        fill="#e3cc89"
        stroke="#8b866d"
        stroke-width="1.5"
      />
      <path d="M299 238v26m-12-13h24m66-13v26m-12-13h23" stroke="#8b866d" />
      <path d="M284 268h30m48 0h29" stroke="#9a8b75" stroke-width="3" />
      <path d="M293 270c0 11 14 12 14 0m60 0c0 11 14 12 14 0" fill="#b1bd93" stroke="#8c9d78" />
      <ellipse cx="434" cy="292" rx="33" ry="10" fill="#abb893" />
      <path d="M434 292v-95m0 47-19-19m19-2 18-19" stroke="#8d8a71" stroke-width="5" />
      <path
        d="M414 247c-25 1-32-24-19-37-16-15-2-40 17-37-2-30 38-32 41-7 31-5 40 27 20 40 20 25-2 44-23 38-13 13-29 11-36 3Z"
        fill="#c8bdd2"
        stroke="#9c8baa"
        stroke-width="1.5"
      />
      <path d="M405 219c5 9 20 10 26 5m9-45c10-7 22 0 22 9" stroke="#ad9aba" />
      <g fill="#ddc8dc">
        <circle cx="414" cy="190" r="4" />
        <circle cx="453" cy="226" r="4" />
        <circle cx="443" cy="205" r="4" />
      </g>
      <g stroke="#80916a" stroke-width="1.6">
        <path
          d="M118 316v-32m0 21-10-6m10-3 9-8M469 316v-32m0 21-10-6m10-3 9-8M225 319v-23m0 14-9-5"
        />
      </g>
      <g fill="#d6b3ad" stroke="#a98585" stroke-width="1">
        <path
          d="M118 285c-17-5-12-21-4-15l4 4 5-6c9-5 13 13-5 17ZM469 285c-17-5-12-21-4-15l4 4 5-6c9-5 13 13-5 17Z"
        />
      </g>
      <g fill="#e0d18d">
        <circle cx="225" cy="295" r="6" />
        <circle cx="99" cy="330" r="3" />
        <circle cx="391" cy="331" r="3" />
        <circle cx="451" cy="344" r="3" />
      </g>
      <path
        d="M145 326c-6-23 30-32 32-4 0 15-26 17-32 4Z"
        fill="#f8f5e8"
        stroke="#a69c84"
        stroke-width="1.5"
      />
      <path
        d="M150 309c-14-30 4-34 9-5m5 1c0-29 18-30 11 3"
        fill="#f8f5e8"
        stroke="#a69c84"
        stroke-width="1.5"
      />
      <circle cx="158" cy="319" r="1.5" fill="#5e6557" />
      <circle cx="169" cy="318" r="1.5" fill="#5e6557" />
      <path d="m162 323 3 2 2-3" stroke="#b78f8b" />
      <ellipse cx="174" cy="326" rx="3" ry="1.7" fill="#e8cbc2" />
      <g stroke="#889c75" stroke-width="1.3">
        <path d="m190 345 3-9 4 9m203 7 3-10 4 9m-268 2 3-8 4 9m314-24 3-10 4 9M254 312l3-8 4 8" />
      </g>
      <path
        d="M492 264c8-17 21-8 13 1-4 5-11 6-13-1Zm0 0c-19-10-21 5-11 8 6 2 11-8 11-8Z"
        fill="#d8bd93"
        stroke="#a68f70"
      />
    </g>
  </svg>
</template>
