<script setup lang="ts">
import type { DateMonthPickerExpose, DateMonthPickerProps, DateMonthPickerSlots } from './type'
import { DateMonthPicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateMonthPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateMonthPickerProps
type Slots = DateMonthPickerSlots
type Expose = DateMonthPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <DateMonthPicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </DateMonthPicker>
</template>
