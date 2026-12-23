<script setup lang="ts">
import type { DateRangePickerExpose, DateRangePickerProps, DateRangePickerSlots } from './type'
import { DateRangePicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateRangePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateRangePickerProps
type Slots = DateRangePickerSlots
type Expose = DateRangePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(DateRangePicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
