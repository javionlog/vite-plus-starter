<script setup lang="ts">
import type { SegmentedExpose, SegmentedProps, SegmentedSlots } from './type'
import { Segmented } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlSegmented', inheritAttrs: false })

type Props = /* @vue-ignore */ SegmentedProps
type Slots = SegmentedSlots
type Expose = SegmentedExpose

const props = withDefaults(defineProps<Props>(), {
  block: undefined,
  vertical: undefined,
  disabled: undefined,
})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Segmented :ref="setRef" v-bind="{ ...mergeProps($attrs, props), options: props.options }">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Segmented>
</template>
