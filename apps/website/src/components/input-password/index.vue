<script setup lang="ts">
import type { InputPasswordExpose, InputPasswordProps, InputPasswordSlots } from './type'
import { InputPassword } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlInputPassword', inheritAttrs: false })

type Props = InputPasswordProps
type Slots = InputPasswordSlots
type Expose = InputPasswordExpose

const props = withDefaults(defineProps<Props>(), {
  visibilityToggle: undefined,
  suffix: undefined,
  iconVisible: undefined,
  disabled: undefined,
  addonBefore: undefined,
  addonAfter: undefined,
  bordered: undefined,
  readonly: undefined,
  hidden: undefined,
  prefix: undefined,
  allowClear: undefined,
  autoFocus: undefined,
  showCount: undefined,
  changeOnComposing: undefined,
})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(InputPassword, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
