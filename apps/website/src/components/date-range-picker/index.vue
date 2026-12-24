<script setup lang="ts">
import type { DateRangePickerExpose, DateRangePickerProps, DateRangePickerSlots } from './type'
import { DateRangePicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateRangePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateRangePickerProps
type Slots = DateRangePickerSlots
type Expose = DateRangePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <DateRangePicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </DateRangePicker>
</template>
