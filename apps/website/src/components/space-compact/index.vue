<script lang="ts">
import type { SlotsType } from 'vue'
import type { SpaceCompactExpose, SpaceCompactProps, SpaceCompactSlots } from './type'
import { SpaceCompact } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSpaceCompact = defineComponent(
  (_props: SpaceCompactProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SpaceCompactExpose>()
    expose(exposed)
    return () => h(SpaceCompact, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSpaceCompact', inheritAttrs: false, slots: Object as SlotsType<SpaceCompactSlots> },
)

export default GlSpaceCompact as typeof GlSpaceCompact & {
  new (): InstanceType<typeof GlSpaceCompact> & SpaceCompactExpose
}
</script>
