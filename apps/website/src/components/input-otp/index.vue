<script setup lang="ts">
import type { InputOTPExpose, InputOTPProps, InputOTPSlots } from './type'
import { InputOTP } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlInputOTP', inheritAttrs: false })

type Props = /* @vue-ignore */ InputOTPProps
type Slots = InputOTPSlots
type Expose = InputOTPExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(InputOTP, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
