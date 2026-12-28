<script lang="ts">
import type { SlotsType } from 'vue'
import type { CascaderPanelExpose, CascaderPanelProps, CascaderPanelSlots } from './type'
import { CascaderPanel } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCascaderPanel = defineComponent(
  (_props: CascaderPanelProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<CascaderPanelExpose>()
    expose(exposed)
    return () => h(CascaderPanel, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlCascaderPanel',
    inheritAttrs: false,
    slots: Object as SlotsType<CascaderPanelSlots>,
  },
)

export default GlCascaderPanel as typeof GlCascaderPanel & {
  new (): InstanceType<typeof GlCascaderPanel> & CascaderPanelExpose
}
</script>
