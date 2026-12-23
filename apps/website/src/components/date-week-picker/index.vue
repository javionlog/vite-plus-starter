<script setup lang="ts">
import type { DateWeekPickerExpose, DateWeekPickerProps, DateWeekPickerSlots } from './type'
import { DateWeekPicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateWeekPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateWeekPickerProps
type Slots = DateWeekPickerSlots
type Expose = DateWeekPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(DateWeekPicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
