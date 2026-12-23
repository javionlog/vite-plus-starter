<script setup lang="ts">
import type { TextAreaExpose, TextAreaProps, TextAreaSlots } from './type'
import { TextArea } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTextArea', inheritAttrs: false })

type Props = /* @vue-ignore */ TextAreaProps
type Slots = TextAreaSlots
type Expose = TextAreaExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(TextArea, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
