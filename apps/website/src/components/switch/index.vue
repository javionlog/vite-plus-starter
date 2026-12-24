<script setup lang="ts">
import type { SwitchExpose, SwitchProps, SwitchSlots } from './type'
import { Switch } from 'antdv-next'
import { mergeProps } from 'vue'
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
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Switch :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots as any" #[name]="scope">
      <slot :name="name as keyof typeof slots" v-bind="scope as any" />
    </template>
  </Switch>
</template>
