<script setup lang="ts">
import type { TransferExpose, TransferProps, TransferSlots } from './type'
import { Transfer } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Transfer, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
