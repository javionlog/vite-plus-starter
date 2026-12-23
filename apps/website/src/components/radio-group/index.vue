<script setup lang="ts">
import type { RadioGroupExpose, RadioGroupProps, RadioGroupSlots } from './type'
import { RadioGroup } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlRadioGroup', inheritAttrs: false })

type Props = RadioGroupProps
type Slots = RadioGroupSlots
type Expose = RadioGroupExpose

const props = withDefaults(defineProps<Props>(), {
  disabled: undefined,
  block: undefined,
  vertical: undefined,
})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(RadioGroup, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
