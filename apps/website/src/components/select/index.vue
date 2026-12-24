<script setup lang="ts">
import type { SelectExpose, SelectProps, SelectSlots } from './type'
import { Select } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlSelect', inheritAttrs: false })

type Props = /* @vue-ignore */ SelectProps
type Slots = SelectSlots
type Expose = SelectExpose

const props = withDefaults(defineProps<Props>(), {})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <Select :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </Select>
</template>
