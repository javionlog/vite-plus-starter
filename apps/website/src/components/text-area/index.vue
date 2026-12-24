<script setup lang="ts">
import type { TextAreaExpose, TextAreaProps, TextAreaSlots } from './type'
import { TextArea } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlTextArea', inheritAttrs: false })

type Props = /* @vue-ignore */ TextAreaProps
type Slots = TextAreaSlots
type Expose = TextAreaExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <TextArea :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope = {}">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </TextArea>
</template>
