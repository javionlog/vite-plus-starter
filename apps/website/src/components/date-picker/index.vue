<script setup lang="ts">
import type { DatePickerExpose, DatePickerProps, DatePickerSlots } from './type'
import { DatePicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDatePicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DatePickerProps
type Slots = DatePickerSlots
type Expose = DatePickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(DatePicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
