<script setup lang="ts">
import type { GridItemProps } from './type'
import { computed, inject, useAttrs } from 'vue'
import { clampGridColumn, gridColumnsKey } from '../grid/layout'

type Props = GridItemProps

const props = defineProps<Props>()
const attrs = useAttrs()
const columns = inject(gridColumnsKey, undefined)

const className = computed(() => ['gl-grid-item', 'min-w-0', attrs.class])
const style = computed(() => ({
  ...(attrs.style as Record<string, unknown> | undefined),
  gridColumn: columns ? clampGridColumn(props.gridColumn, columns.value) : props.gridColumn,
  marginLeft: props.marginLeft,
  display: props.hidden ? 'none' : undefined,
}))
</script>

<template>
  <div v-bind="attrs" :class="className" :style="style">
    <slot />
  </div>
</template>
