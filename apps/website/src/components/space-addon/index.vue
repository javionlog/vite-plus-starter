<script lang="ts">
import type { SlotsType } from 'vue'
import type { SpaceAddonExpose, SpaceAddonProps, SpaceAddonSlots } from './type'
import { SpaceAddon } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSpaceAddon = defineComponent(
  (_props: SpaceAddonProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SpaceAddonExpose>()
    expose(exposed)
    return () => h(SpaceAddon, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSpaceAddon', inheritAttrs: false, slots: Object as SlotsType<SpaceAddonSlots> },
)

export default GlSpaceAddon as typeof GlSpaceAddon & {
  new (): InstanceType<typeof GlSpaceAddon> & SpaceAddonExpose
}
</script>
