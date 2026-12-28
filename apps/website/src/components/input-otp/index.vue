<script lang="ts">
import type { SlotsType } from 'vue'
import type { InputOTPExpose, InputOTPProps, InputOTPSlots } from './type'
import { InputOTP } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlInputOTP = defineComponent(
  (_props: InputOTPProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<InputOTPExpose>()
    expose(exposed)
    return () => h(InputOTP, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlInputOTP',
    inheritAttrs: false,
    slots: Object as SlotsType<InputOTPSlots>,
  },
)

export default GlInputOTP as typeof GlInputOTP & {
  new (): InstanceType<typeof GlInputOTP> & InputOTPExpose
}
</script>
