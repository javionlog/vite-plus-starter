<script setup lang="ts">
import type { InputSearchExpose, InputSearchProps, InputSearchSlots } from './type'
import { InputSearch } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(InputSearch, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
