<script setup lang="ts">
import type { GridItemProps } from './type'
import { computed, useAttrs } from 'vue'

type Props = GridItemProps

const props = defineProps<Props>()
const attrs = useAttrs()

const className = computed(() => ['gl-grid-item', 'min-w-0', attrs.class])
const style = computed(() => ({
  ...(attrs.style as Record<string, unknown> | undefined),
  gridColumn: props.gridColumn,
  marginLeft: props.marginLeft,
  display: props.hidden ? 'none' : undefined,
}))
</script>

<template>
  <div v-bind="attrs" :class="className" :style="style">
    <slot />
  </div>
</template>
