<script lang="ts">
import type { SlotsType } from 'vue'
import type { InputNumberExpose, InputNumberProps, InputNumberSlots } from './type'
import { InputNumber } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlInputNumber = defineComponent(
  (_props: InputNumberProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<InputNumberExpose>()
    expose(exposed)
    return () => h(InputNumber, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlInputNumber',
    inheritAttrs: false,
    slots: Object as SlotsType<InputNumberSlots>,
  },
)

export default GlInputNumber as typeof GlInputNumber & {
  new (): InstanceType<typeof GlInputNumber> & InputNumberExpose
}
</script>
