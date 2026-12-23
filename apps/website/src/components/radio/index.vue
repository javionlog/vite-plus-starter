<script setup lang="ts">
import type { RadioExpose, RadioProps, RadioSlots } from './type'
import { Radio } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Radio, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
