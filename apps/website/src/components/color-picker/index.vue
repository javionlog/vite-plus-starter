<script lang="ts">
import type { SlotsType } from 'vue'
import type { ColorPickerExpose, ColorPickerProps, ColorPickerSlots } from './type'
import { ColorPicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlColorPicker = defineComponent(
  (_props: ColorPickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ColorPickerExpose>()
    expose(exposed)
    return () => h(ColorPicker, { ...attrs, ref: setRef } as ColorPickerProps, slots)
  },
  {
    name: 'GlColorPicker',
    inheritAttrs: false,
    slots: Object as SlotsType<ColorPickerSlots>,
  },
)

export default GlColorPicker as typeof GlColorPicker & {
  new (): InstanceType<typeof GlColorPicker> & ColorPickerExpose
}
</script>
