<script setup lang="ts">
import type { GridItemProps } from '../grid-item/type'
import type { GridProps } from './type'
import { computed, onBeforeUpdate, provide, useAttrs, useTemplateRef } from 'vue'
import { useScreen } from '@/composables'
import { createGridLayout, gridColumnsKey, resolveColumns } from './layout'

type Props = GridProps

const props = withDefaults(defineProps<Props>(), {
  alignItems: 'center',
  gap: 16,
  collapsed: true,
  collapsedRows: 1,
})

const attrs = useAttrs()
const gridRef = useTemplateRef<HTMLElement | null>('grid')
const { breakpoint } = useScreen(gridRef)

const column = computed(() => resolveColumns(props.columns, breakpoint.value))
provide(gridColumnsKey, column)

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

let layout = createGridLayout(column.value, props.collapsedRows)

onBeforeUpdate(() => {
  layout = createGridLayout(column.value, props.collapsedRows)
})

const itemProps = (layout: ReturnType<typeof createGridLayout>, child: GridItemProps) => {
  const { width, offset, hidden, gridColumn } = layout(child)

  return {
    hidden: props.collapsed && hidden,
    gridColumn: gridColumn ?? (width > 1 ? `span ${width}` : undefined),
    marginLeft: offset > 0 ? `calc((100% + ${colGap.value}px) / ${width} * ${offset})` : undefined,
  }
}

// The sequential API is valid only when every item is evaluated in the Grid slot render.
const getItemProps = (child: GridItemProps) => itemProps(layout, child)
const getItemsProps = (children: GridItemProps[]) => {
  const currentLayout = createGridLayout(column.value, props.collapsedRows)
  return children.map(child => itemProps(currentLayout, child))
}
</script>

<template>
  <div ref="grid" v-bind="attrs" class="gl-grid" :style="gridStyle">
    <slot :get-item-props="getItemProps" :get-items-props="getItemsProps" />
  </div>
</template>
