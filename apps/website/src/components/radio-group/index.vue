<script lang="ts">
import type { SlotsType } from 'vue'
import type { RadioGroupExpose, RadioGroupProps, RadioGroupSlots } from './type'
import { RadioGroup } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlRadioGroup = defineComponent(
  (_props: RadioGroupProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<RadioGroupExpose>()
    expose(exposed)
    return () => h(RadioGroup, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlRadioGroup',
    inheritAttrs: false,
    slots: Object as SlotsType<RadioGroupSlots>,
  },
)

export default GlRadioGroup as typeof GlRadioGroup & {
  new (): InstanceType<typeof GlRadioGroup> & RadioGroupExpose
}
</script>
