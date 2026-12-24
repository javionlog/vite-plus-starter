<script setup lang="ts">
import type { CheckboxGroupExpose, CheckboxGroupProps, CheckboxGroupSlots } from './type'
import { CheckboxGroup } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCheckboxGroup', inheritAttrs: false })

type Props = CheckboxGroupProps
type Slots = CheckboxGroupSlots
type Expose = CheckboxGroupExpose

const props = withDefaults(defineProps<Props>(), { disabled: undefined })
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <CheckboxGroup :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </CheckboxGroup>
</template>
