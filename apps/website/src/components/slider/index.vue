<script setup lang="ts">
import type { SliderExpose, SliderProps, SliderSlots } from './type'
import { Slider } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlSlider', inheritAttrs: false })

type Props = SliderProps
type Slots = SliderSlots
type Expose = SliderExpose

const props = withDefaults(defineProps<Props>(), {
  reverse: undefined,
  dots: undefined,
  included: undefined,
  disabled: undefined,
  keyboard: undefined,
  vertical: undefined,
  autoFocus: undefined,
  ariaRequired: undefined,
  range: undefined,
})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Slider, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
