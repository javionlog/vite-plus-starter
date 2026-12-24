<script setup lang="ts">
import type { InputNumberExpose, InputNumberProps, InputNumberSlots } from './type'
import { InputNumber } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlInputNumber', inheritAttrs: false })

type Props = /* @vue-ignore */ InputNumberProps
type Slots = InputNumberSlots
type Expose = InputNumberExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <InputNumber :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope = {}">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </InputNumber>
</template>
