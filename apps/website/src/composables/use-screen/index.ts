import type { Ref } from 'vue'
import type { ScreenSizeKey } from '@/constants'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { SCREEN_SIZE_KEYS, SCREEN_SIZE_MAP } from '@/constants'

export const useScreen = (target?: Readonly<Ref<HTMLElement | null>>) => {
  const screenWidth = ref<number>()
  const breakpoint = ref<ScreenSizeKey>(SCREEN_SIZE_KEYS[SCREEN_SIZE_KEYS.length - 1])
  let cleanup: (() => void) | undefined

  const updateScreen = (width?: number) => {
    if (width !== undefined && width > 0) {
      screenWidth.value = width
    }
  }

  const updateBreakpoint = (width?: number) => {
    if (width === undefined) {
      breakpoint.value = SCREEN_SIZE_KEYS[SCREEN_SIZE_KEYS.length - 1]
      return
    }

    for (const [key, range] of Object.entries(SCREEN_SIZE_MAP)) {
      if (width >= range[0] && width < range[1]) {
        breakpoint.value = key as ScreenSizeKey
        return
      }
    }

    breakpoint.value = SCREEN_SIZE_KEYS[SCREEN_SIZE_KEYS.length - 1]
  }

  onMounted(() => {
    if (target) {
      cleanup = watch(
        target,
        (element, _, onCleanup) => {
          screenWidth.value = undefined
          if (!element) return

          const observer = new ResizeObserver(([entry]) => updateScreen(entry?.contentRect.width))
          observer.observe(element)
          onCleanup(() => observer.disconnect())
        },
        { immediate: true, flush: 'post' },
      )
    } else {
      const update = () => updateScreen(window.innerWidth)
      window.addEventListener('resize', update)
      update()
      cleanup = () => window.removeEventListener('resize', update)
    }
  })
  onBeforeUnmount(() => cleanup?.())

  watch(screenWidth, updateBreakpoint, { immediate: true })

  return {
    breakpoint,
    isMobile: computed(() => breakpoint.value === 'xs'),
    screenWidth,
  }
}
