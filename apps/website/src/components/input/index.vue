<script setup lang="ts">
import type { InputExpose, InputProps, InputSlots } from './type'
import { Input } from 'antdv-next'
import { mergeProps } from 'vue'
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

const { exposed, setRef } = forwardRef<Expose>()

defineExpose<Expose>(exposed)
</script>

<template>
  <Input :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope = {}">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Input>
</template>
