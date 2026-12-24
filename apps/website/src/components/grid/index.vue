<script setup lang="ts">
import type { ScreenSizeKey } from '@/constants'
import type { GridProps } from './type'
import { computed, onBeforeUpdate, useAttrs, useTemplateRef } from 'vue'
import { useScreen } from '@/composables'

type Props = GridProps

const props = withDefaults(defineProps<Props>(), {
  alignItems: 'center',
  gap: 16,
  collapsed: true,
  maxRows: 1,
})

const attrs = useAttrs()
const gridRef = useTemplateRef<HTMLElement | null>('grid')
const { breakpoint } = useScreen(gridRef)

const defaultColumns: Record<ScreenSizeKey, number> = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 5,
  '2xl': 6,
}

const column = computed(() => {
  if (props.columns === undefined) return defaultColumns[breakpoint.value]
  if (typeof props.columns === 'object') return props.columns[breakpoint.value]
  return props.columns
})

const gridGap = computed(() =>
  Array.isArray(props.gap) ? `${props.gap[0]}px ${props.gap[1]}px` : `${props.gap}px`,
)
const colGap = computed(() => (Array.isArray(props.gap) ? props.gap[1] : props.gap))
const gridStyle = computed(() => ({
  ...(attrs.style as Record<string, unknown> | undefined),
  display: 'grid',
  gap: gridGap.value,
  gridTemplateColumns: `repeat(${column.value}, 1fr)`,
  justifyContent: props.justifyContent,
  alignItems: props.alignItems,
}))

let visibleCount = 0

onBeforeUpdate(() => {
  visibleCount = 0
})

const getItemProps = (child: unknown) => {
  const item = child as { column?: { span?: number; offset?: number } }
  const span = item.column?.span ?? 1
  const offset = item.column?.offset ?? 0
  const safeSpan = Math.max(1, Math.min(span, column.value))
  const safeOffset = Math.max(0, Math.min(offset, column.value - safeSpan))
  const safeWidth = safeSpan + safeOffset
  const hidden = props.collapsed && visibleCount + safeWidth > props.maxRows * column.value

  visibleCount += safeWidth

  return {
    hidden,
    gridColumn: safeWidth > 1 ? `span ${safeWidth}` : undefined,
    marginLeft:
      safeOffset > 0
        ? `calc((100% + ${colGap.value}px) / ${safeWidth} * ${safeOffset})`
        : undefined,
  }
}
</script>

<template>
  <div ref="grid" v-bind="attrs" class="gl-grid" :style="gridStyle">
    <slot :get-item-props="getItemProps" />
  </div>
</template>
