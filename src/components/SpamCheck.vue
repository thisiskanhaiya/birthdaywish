<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
const emit = defineEmits<{ token: [value: string] }>(),
  target = ref<HTMLElement | null>(null),
  error = ref('')
let widget: string | undefined,
  active = true
type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  remove: (id: string) => void
}
const getWidget = () => (window as unknown as { turnstile?: Turnstile }).turnstile
onMounted(async () => {
  try {
    if (!getWidget())
      await new Promise<void>((resolve, reject) => {
        let script = document.querySelector<HTMLScriptElement>('#turnstile-script')
        const timer = setTimeout(
          () =>
            reject(
              new Error('Spam protection took too long to load. Please refresh and try again.'),
            ),
          15000,
        )
        const loaded = () => {
          clearTimeout(timer)
          resolve()
        }
        if (!script) {
          script = document.createElement('script')
          script.id = 'turnstile-script'
          script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
          script.async = true
          script.onload = loaded
          script.onerror = () => {
            clearTimeout(timer)
            script?.remove()
            reject(new Error('Spam protection couldn’t load. Check your connection, then refresh.'))
          }
          document.head.appendChild(script)
        } else if (getWidget()) loaded()
        else script.addEventListener('load', loaded, { once: true })
      })
    if (active && target.value)
      widget = getWidget()?.render(target.value, {
        sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (value: string) => {
          error.value = ''
          emit('token', value)
        },
        'expired-callback': () => emit('token', ''),
        'error-callback': () => {
          emit('token', '')
          error.value = 'The little security check had a hiccup. Please try it again.'
        },
      })
  } catch (e) {
    error.value = (e as Error).message
  }
})
onBeforeUnmount(() => {
  active = false
  if (widget) getWidget()?.remove(widget)
})
</script>
<template>
  <div class="turnstile-container">
    <div ref="target" />
    <p v-if="error" class="form-message" role="alert">{{ error }}</p>
  </div>
</template>
