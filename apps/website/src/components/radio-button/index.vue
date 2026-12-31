<script lang="ts">
import type { SlotsType } from 'vue'
import type { RadioButtonExpose, RadioButtonProps, RadioButtonSlots } from './type'
import { RadioButton } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlRadioButton = defineComponent(
  (_props: RadioButtonProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<RadioButtonExpose>()
    expose(exposed)
    return () => h(RadioButton, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlRadioButton', inheritAttrs: false, slots: Object as SlotsType<RadioButtonSlots> },
)

export default GlRadioButton as typeof GlRadioButton & {
  new (): InstanceType<typeof GlRadioButton> & RadioButtonExpose
}
</script>
