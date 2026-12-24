<script setup lang="ts">
import type { InputOTPExpose, InputOTPProps, InputOTPSlots } from './type'
import { InputOTP } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlInputOTP', inheritAttrs: false })

type Props = /* @vue-ignore */ InputOTPProps
type Slots = InputOTPSlots
type Expose = InputOTPExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <InputOTP :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </InputOTP>
</template>
