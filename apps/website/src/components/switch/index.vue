<script setup lang="ts">
import type { SwitchExpose, SwitchProps, SwitchSlots } from './type'
import { Switch } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlSwitch', inheritAttrs: false })

type Props = SwitchProps
type Slots = SwitchSlots
type Expose = SwitchExpose

const props = withDefaults(defineProps<Props>(), {
  checked: undefined,
  defaultChecked: undefined,
  value: undefined,
  defaultValue: undefined,
  checkedValue: undefined,
  unCheckedValue: undefined,
  disabled: undefined,
  loading: undefined,
  autoFocus: undefined,
  checkedChildren: undefined,
  unCheckedChildren: undefined,
})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Switch, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
