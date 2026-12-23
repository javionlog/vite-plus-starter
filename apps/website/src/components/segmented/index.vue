<script setup lang="ts">
import type { SegmentedExpose, SegmentedProps, SegmentedSlots } from './type'
import { Segmented } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () =>
  h(
    Segmented,
    { ...mergeProps(attrs, props, { ref: setRef }), options: props.options },
    slots as any,
  )
</script>

<template>
  <InnerControl />
</template>
