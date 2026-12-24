<script setup lang="ts">
import type { RadioGroupExpose, RadioGroupProps, RadioGroupSlots } from './type'
import { RadioGroup } from 'antdv-next'
import { mergeProps } from 'vue'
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
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <RadioGroup :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </RadioGroup>
</template>
