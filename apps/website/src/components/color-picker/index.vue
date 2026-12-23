<script setup lang="ts">
import type { ColorPickerExpose, ColorPickerProps, ColorPickerSlots } from './type'
import { ColorPicker } from 'antdv-next'
import { h, mergeProps, useAttrs } from 'vue'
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
const attrs = useAttrs()
const { exposed, setRef } = forwardRef<Expose>()
defineExpose<Expose>(exposed)

const InnerControl = () =>
  h(ColorPicker, mergeProps(attrs, props, { ref: setRef }) as ColorPickerProps, slots as any)
</script>

<template>
  <InnerControl />
</template>
