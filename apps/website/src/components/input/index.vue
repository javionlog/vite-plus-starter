<script setup lang="ts">
import type { InputExpose, InputProps, InputSlots } from './type'
import { Input } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({
  name: 'GlInput',
  inheritAttrs: false,
})

type Props = InputProps
type Slots = InputSlots
type Expose = InputExpose

const props = withDefaults(defineProps<Props>(), {
  readonly: undefined,
  hidden: undefined,
  autoFocus: undefined,
  disabled: undefined,
  bordered: undefined,
  addonBefore: undefined,
  addonAfter: undefined,
  prefix: undefined,
  suffix: undefined,
  allowClear: undefined,
  showCount: undefined,
  changeOnComposing: undefined,
})

const slots = defineSlots<Slots>()
const attrs = useAttrs()

const { exposed, setRef } = forwardRef<Expose>()

defineExpose<Expose>(exposed)

const InnerControl = () => h(Input, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
