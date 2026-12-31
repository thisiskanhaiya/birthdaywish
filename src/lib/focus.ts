import { nextTick, onBeforeUnmount, watch, type Ref } from 'vue'
export function useFocusTrap(target: Ref<HTMLElement | null>, isOpen: Ref<boolean>) {
  let previous: HTMLElement | null = null
  const focusable = () =>
    Array.from(
      target.value?.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),input,select,textarea,[tabindex="0"]',
      ) || [],
    ).filter((el) => el.getClientRects().length && !el.closest('[inert]'))
  function keydown(e: KeyboardEvent) {
    if (e.key !== 'Tab') return
    const list = focusable()
    const first = list[0],
      last = list.at(-1)
    if (!first) {
      e.preventDefault()
      return
    }
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last?.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
  watch(
    isOpen,
    async (value) => {
      if (value) {
        previous = document.activeElement as HTMLElement
        await nextTick()
        focusable()[0]?.focus()
        target.value?.addEventListener('keydown', keydown)
      } else {
        target.value?.removeEventListener('keydown', keydown)
        await nextTick()
        if (previous?.isConnected && !previous.closest('[inert]')) previous.focus()
      }
    },
    { flush: 'post' },
  )
  onBeforeUnmount(() => target.value?.removeEventListener('keydown', keydown))
}
