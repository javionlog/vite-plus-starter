<script lang="ts">
import type { SlotsType } from 'vue'
import type { SwitchExpose, SwitchProps, SwitchSlots } from './type'
import { Switch } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSwitch = defineComponent(
  (_props: SwitchProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SwitchExpose>()
    expose(exposed)
    return () => h(Switch, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlSwitch',
    inheritAttrs: false,
    slots: Object as SlotsType<SwitchSlots>,
  },
)

export default GlSwitch as typeof GlSwitch & {
  new (): InstanceType<typeof GlSwitch> & SwitchExpose
}
</script>
