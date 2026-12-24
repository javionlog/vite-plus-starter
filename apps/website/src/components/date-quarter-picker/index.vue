<script setup lang="ts">
import type {
  DateQuarterPickerExpose,
  DateQuarterPickerProps,
  DateQuarterPickerSlots,
} from './type'
import { DateQuarterPicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateQuarterPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateQuarterPickerProps
type Slots = DateQuarterPickerSlots
type Expose = DateQuarterPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <DateQuarterPicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </DateQuarterPicker>
</template>
