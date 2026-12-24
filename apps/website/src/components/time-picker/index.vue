<script setup lang="ts">
import type { TimePickerExpose, TimePickerProps, TimePickerSlots } from './type'
import { TimePicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTimePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ TimePickerProps
type Slots = TimePickerSlots
type Expose = TimePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <TimePicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </TimePicker>
</template>
