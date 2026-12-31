<script lang="ts">
import type { SlotsType } from 'vue'
import type { WatermarkExpose, WatermarkProps, WatermarkSlots } from './type'
import { Watermark } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlWatermark = defineComponent(
  (_props: WatermarkProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<WatermarkExpose>()
    expose(exposed)
    return () => h(Watermark, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlWatermark', inheritAttrs: false, slots: Object as SlotsType<WatermarkSlots> },
)

Object.assign(GlWatermark, {
  install: (app: import('vue').App) => app.component('GlWatermark', GlWatermark),
})
export default GlWatermark as typeof GlWatermark & {
  install: (app: import('vue').App) => void
  new (): InstanceType<typeof GlWatermark> & WatermarkExpose
}
</script>
