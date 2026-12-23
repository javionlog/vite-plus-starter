<script setup lang="ts">
import type { TimePickerExpose, TimePickerProps, TimePickerSlots } from './type'
import { TimePicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTimePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ TimePickerProps
type Slots = TimePickerSlots
type Expose = TimePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(TimePicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
