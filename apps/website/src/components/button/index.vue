<script lang="ts">
import type { SlotsType } from 'vue'
import type { ButtonExpose, ButtonProps, ButtonSlots } from './type'
import { Button } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlButton = defineComponent(
  (_props: ButtonProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ButtonExpose>()
    expose(exposed)
    return () => h(Button, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlButton',
    inheritAttrs: false,
    slots: Object as SlotsType<ButtonSlots>,
  },
)

export default GlButton as typeof GlButton & {
  new (): InstanceType<typeof GlButton> & ButtonExpose
}
</script>
