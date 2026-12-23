<script setup lang="ts">
import type { CheckboxGroupExpose, CheckboxGroupProps, CheckboxGroupSlots } from './type'
import { CheckboxGroup } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlCheckboxGroup', inheritAttrs: false })

type Props = CheckboxGroupProps
type Slots = CheckboxGroupSlots
type Expose = CheckboxGroupExpose

const props = withDefaults(defineProps<Props>(), { disabled: undefined })
const slots = defineSlots<Slots>()
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () => h(CheckboxGroup, mergeProps(attrs, props, { ref: setRef }), slots as any)
</script>

<template>
  <InnerControl />
</template>
