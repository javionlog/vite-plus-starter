<script setup lang="ts">
import type { TimeRangePickerExpose, TimeRangePickerProps, TimeRangePickerSlots } from './type'
import { TimeRangePicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTimeRangePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ TimeRangePickerProps
type Slots = TimeRangePickerSlots
type Expose = TimeRangePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <TimeRangePicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </TimeRangePicker>
</template>
