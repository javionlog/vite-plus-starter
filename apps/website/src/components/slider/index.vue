<script setup lang="ts">
import type { SliderExpose, SliderProps, SliderSlots } from './type'
import { Slider } from 'antdv-next'
import { mergeProps } from 'vue'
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
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Slider :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Slider>
</template>
