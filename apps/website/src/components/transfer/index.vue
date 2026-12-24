<script setup lang="ts">
import type { TransferExpose, TransferProps, TransferSlots } from './type'
import { Transfer } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTransfer', inheritAttrs: false })

type Props = TransferProps
type Slots = TransferSlots
type Expose = TransferExpose

const props = withDefaults(defineProps<Props>(), {
  disabled: undefined,
  showSearch: undefined,
  showSelectAll: undefined,
  oneWay: undefined,
  pagination: undefined,
  selectionsIcon: undefined,
})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Transfer :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Transfer>
</template>
