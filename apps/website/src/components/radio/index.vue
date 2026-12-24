<script setup lang="ts">
import type { RadioExpose, RadioProps, RadioSlots } from './type'
import { Radio } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlRadio', inheritAttrs: false })

type Props = RadioProps
type Slots = RadioSlots
type Expose = RadioExpose

const props = withDefaults(defineProps<Props>(), {
  defaultChecked: undefined,
  checked: undefined,
  checkedValue: undefined,
  unCheckedValue: undefined,
  disabled: undefined,
  autoFocus: undefined,
  skipGroup: undefined,
  required: undefined,
})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Radio :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots as any" #[name]="scope">
      <slot :name="name as keyof typeof slots" v-bind="scope as any" />
    </template>
  </Radio>
</template>
