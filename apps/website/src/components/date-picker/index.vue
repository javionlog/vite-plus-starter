<script setup lang="ts">
import type { DatePickerExpose, DatePickerProps, DatePickerSlots } from './type'
import { DatePicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDatePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DatePickerProps
type Slots = DatePickerSlots
type Expose = DatePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <DatePicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </DatePicker>
</template>
