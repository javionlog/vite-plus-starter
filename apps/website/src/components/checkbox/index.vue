<script setup lang="ts">
import type { CheckboxExpose, CheckboxProps, CheckboxSlots } from './type'
import { Checkbox } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Checkbox, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
