<script setup lang="ts">
import type { ButtonProps, ButtonSlots, ButtonExpose } from './type'
import { Button } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlButton', inheritAttrs: false })

type Props = ButtonProps
type Slots = ButtonSlots
type Expose = ButtonExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const forwardedSlots = slots as Record<string, (...args: any[]) => any>
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Button :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in forwardedSlots" #[name]="scope">
      <slot :name="name as keyof Slots" v-bind="scope as any" />
    </template>
  </Button>
</template>
