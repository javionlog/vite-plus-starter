<script setup lang="ts">
import type { InputSearchExpose, InputSearchProps, InputSearchSlots } from './type'
import { InputSearch } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlInputSearch', inheritAttrs: false })

type Props = InputSearchProps
type Slots = InputSearchSlots
type Expose = InputSearchExpose

const props = withDefaults(defineProps<Props>(), {
  enterButton: undefined,
  searchIcon: undefined,
  loading: undefined,
  hidden: undefined,
  disabled: undefined,
  addonBefore: undefined,
  addonAfter: undefined,
  bordered: undefined,
  readonly: undefined,
  prefix: undefined,
  suffix: undefined,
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
  <InputSearch :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope = {}">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </InputSearch>
</template>
