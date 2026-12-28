<script lang="ts">
import type { SlotsType } from 'vue'
import type { RateExpose, RateProps, RateSlots } from './type'
import { Rate } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlRate = defineComponent(
  (_props: RateProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<RateExpose>()
    expose(exposed)
    return () => h(Rate, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlRate',
    inheritAttrs: false,
    slots: Object as SlotsType<RateSlots>,
  },
)

export default GlRate as typeof GlRate & {
  new (): InstanceType<typeof GlRate> & RateExpose
}
</script>
