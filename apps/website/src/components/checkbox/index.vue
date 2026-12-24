<script setup lang="ts">
import type { CheckboxExpose, CheckboxProps, CheckboxSlots } from './type'
import { Checkbox } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCheckbox', inheritAttrs: false })

type Props = CheckboxProps
type Slots = CheckboxSlots
type Expose = CheckboxExpose

const props = withDefaults(defineProps<Props>(), {
  defaultChecked: undefined,
  checked: undefined,
  checkedValue: undefined,
  unCheckedValue: undefined,
  disabled: undefined,
  autoFocus: undefined,
  skipGroup: undefined,
  required: undefined,
  indeterminate: undefined,
})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Checkbox :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots as any" #[name]="scope">
      <slot :name="name as keyof typeof slots" v-bind="scope as any" />
    </template>
  </Checkbox>
</template>
