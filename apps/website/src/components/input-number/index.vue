<script setup lang="ts">
import type { InputNumberExpose, InputNumberProps, InputNumberSlots } from './type'
import { InputNumber } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlInputNumber', inheritAttrs: false })

type Props = /* @vue-ignore */ InputNumberProps
type Slots = InputNumberSlots
type Expose = InputNumberExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(InputNumber, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
