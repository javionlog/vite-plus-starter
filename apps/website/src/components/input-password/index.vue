<script setup lang="ts">
import type { InputPasswordExpose, InputPasswordProps, InputPasswordSlots } from './type'
import { InputPassword } from 'antdv-next'
import { mergeProps } from 'vue'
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
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <InputPassword :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </InputPassword>
</template>
