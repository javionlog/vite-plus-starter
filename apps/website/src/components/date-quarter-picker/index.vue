<script setup lang="ts">
import type {
  DateQuarterPickerExpose,
  DateQuarterPickerProps,
  DateQuarterPickerSlots,
} from './type'
import { DateQuarterPicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlDateQuarterPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ DateQuarterPickerProps
type Slots = DateQuarterPickerSlots
type Expose = DateQuarterPickerExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(DateQuarterPicker, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
