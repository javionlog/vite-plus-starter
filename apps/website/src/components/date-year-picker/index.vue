<script setup lang="ts">
import type { DateYearPickerExpose, DateYearPickerProps, DateYearPickerSlots } from './type'
import { DateYearPicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateYearPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateYearPickerProps
type Slots = DateYearPickerSlots
type Expose = DateYearPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(DateYearPicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
