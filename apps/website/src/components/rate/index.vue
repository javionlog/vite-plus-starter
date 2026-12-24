<script setup lang="ts">
import type { RateExpose, RateProps, RateSlots } from './type'
import { Rate } from 'antdv-next'
import { mergeProps } from 'vue'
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
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Rate :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Rate>
</template>
