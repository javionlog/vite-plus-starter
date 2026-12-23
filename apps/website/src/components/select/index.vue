<script setup lang="ts">
import type { SelectExpose, SelectProps, SelectSlots } from './type'
import { Select } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlSelect', inheritAttrs: false })

type Props = /* @vue-ignore */ SelectProps
type Slots = SelectSlots
type Expose = SelectExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(Select, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
