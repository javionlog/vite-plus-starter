<script setup lang="ts">
import type { DateYearPickerExpose, DateYearPickerProps, DateYearPickerSlots } from './type'
import { DateYearPicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateYearPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateYearPickerProps
type Slots = DateYearPickerSlots
type Expose = DateYearPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <DateYearPicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </DateYearPicker>
</template>
