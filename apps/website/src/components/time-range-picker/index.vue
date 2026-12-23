<script setup lang="ts">
import type { TimeRangePickerExpose, TimeRangePickerProps, TimeRangePickerSlots } from './type'
import { TimeRangePicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTimeRangePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ TimeRangePickerProps
type Slots = TimeRangePickerSlots
type Expose = TimeRangePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(TimeRangePicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
