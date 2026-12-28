<script lang="ts">
import type { SlotsType } from 'vue'
import type { InputPasswordExpose, InputPasswordProps, InputPasswordSlots } from './type'
import { InputPassword } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlInputPassword = defineComponent(
  (_props: InputPasswordProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<InputPasswordExpose>()
    expose(exposed)
    return () => h(InputPassword, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlInputPassword',
    inheritAttrs: false,
    slots: Object as SlotsType<InputPasswordSlots>,
  },
)

export default GlInputPassword as typeof GlInputPassword & {
  new (): InstanceType<typeof GlInputPassword> & InputPasswordExpose
}
</script>
