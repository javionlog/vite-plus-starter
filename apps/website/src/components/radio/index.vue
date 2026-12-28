<script lang="ts">
import type { SlotsType } from 'vue'
import type { RadioExpose, RadioProps, RadioSlots } from './type'
import { Radio } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlRadio = defineComponent(
  (_props: RadioProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<RadioExpose>()
    expose(exposed)
    return () => h(Radio, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlRadio',
    inheritAttrs: false,
    slots: Object as SlotsType<RadioSlots>,
  },
)

export default GlRadio as typeof GlRadio & {
  new (): InstanceType<typeof GlRadio> & RadioExpose
}
</script>
