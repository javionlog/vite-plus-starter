import type { MaybeRefOrGetter } from 'vue'
import { nextTick, onActivated, onMounted, onUnmounted, ref, toValue, watch } from 'vue'

type Target = MaybeRefOrGetter<Element | null | undefined>

type ExtendOptions = {
  afterTarget?: Target
  afterHeight?: number
}

export const useAutoHeight = (target: Target, options: ExtendOptions = {}) => {
  const height = ref(0)
  let mutationObserver: MutationObserver | undefined
  let resizeObserver: ResizeObserver | undefined
  let observedAfterElement: Element | null = null

  const updateHeight = () => {
    const element = toValue(target)
    const afterElement = toValue(options.afterTarget) ?? null

    if (afterElement !== observedAfterElement) {
      if (observedAfterElement) resizeObserver?.unobserve(observedAfterElement)
      if (afterElement) resizeObserver?.observe(afterElement)
      observedAfterElement = afterElement
    }

    if (!element || !document.contains(element)) {
      return
    }

    const top = element.getBoundingClientRect().top
    const afterHeight = afterElement?.getBoundingClientRect().height ?? 0
    height.value = window.innerHeight - top - afterHeight - (options.afterHeight ?? 0)
  }

  onMounted(() => {
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateHeight)
    }
    mutationObserver = new MutationObserver(updateHeight)
    mutationObserver.observe(document.body, {
      attributeFilter: ['style', 'class'],
      attributes: true,
      childList: true,
      subtree: true,
    })
    window.addEventListener('resize', updateHeight)
    watch([() => toValue(target), () => toValue(options.afterTarget)], updateHeight, {
      immediate: true,
      flush: 'post',
    })
  })

  onActivated(() => {
    void nextTick(updateHeight)
  })

  onUnmounted(() => {
    mutationObserver?.disconnect()
    resizeObserver?.disconnect()
    window.removeEventListener('resize', updateHeight)
  })

  return { height }
}
