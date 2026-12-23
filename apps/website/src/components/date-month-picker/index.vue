<script setup lang="ts">
import type { DateMonthPickerExpose, DateMonthPickerProps, DateMonthPickerSlots } from './type'
import { DateMonthPicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateMonthPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateMonthPickerProps
type Slots = DateMonthPickerSlots
type Expose = DateMonthPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(DateMonthPicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
