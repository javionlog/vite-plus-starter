<script setup lang="ts">
import type { DateWeekPickerExpose, DateWeekPickerProps, DateWeekPickerSlots } from './type'
import { DateWeekPicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateWeekPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateWeekPickerProps
type Slots = DateWeekPickerSlots
type Expose = DateWeekPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <DateWeekPicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </DateWeekPicker>
</template>
