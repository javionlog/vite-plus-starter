<script setup lang="ts">
import type { ColorPickerExpose, ColorPickerProps, ColorPickerSlots } from './type'
import { ColorPicker } from 'antdv-next'
import { mergeProps } from 'vue'
import { forwardRef } from '@/utils'

defineOptions({ name: 'GlColorPicker', inheritAttrs: false })

type Props = /* @vue-ignore */ ColorPickerProps
type Slots = ColorPickerSlots
type Expose = ColorPickerExpose

const props = withDefaults(defineProps<Props>(), {
  open: undefined,
  disabled: undefined,
  allowClear: undefined,
  arrow: undefined,
  disabledAlpha: undefined,
  disabledFormat: undefined,
  autoAdjustOverflow: undefined,
  destroyOnHidden: undefined,
})
const slots = defineSlots<Slots>()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)
</script>

<template>
  <ColorPicker :ref="setRef" v-bind="mergeProps($attrs, props)">
    <template v-for="(_, name) in slots" #[name]="scope">
      <slot :name="name" v-bind="scope as any" />
    </template>
  </ColorPicker>
</template>
