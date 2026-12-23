<script setup lang="ts">
import type { RateExpose, RateProps, RateSlots } from './type'
import { Rate } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlRate', inheritAttrs: false })

type Props = /* @vue-ignore */ RateProps
type Slots = RateSlots
type Expose = RateExpose

const props = withDefaults(defineProps<Props>(), {
  allowClear: undefined,
  keyboard: undefined,
  autoFocus: undefined,
  allowHalf: undefined,
  disabled: undefined,
  character: undefined,
})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Rate, mergeProps(attrs, props, { ref: setRef }), slots)
</script>

<template>
  <InnerControl />
</template>
