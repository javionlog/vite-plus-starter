<script lang="ts">
import type { SlotsType } from 'vue'
import type { SliderExpose, SliderProps, SliderSlots } from './type'
import { Slider } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSlider = defineComponent(
  (_props: SliderProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SliderExpose>()
    expose(exposed)
    return () => h(Slider, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlSlider',
    inheritAttrs: false,
    slots: Object as SlotsType<SliderSlots>,
  },
)

export default GlSlider as typeof GlSlider & {
  new (): InstanceType<typeof GlSlider> & SliderExpose
}
</script>
