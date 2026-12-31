<script lang="ts">
import type { SlotsType } from 'vue'
import type { LayoutHeaderExpose, LayoutHeaderProps, LayoutHeaderSlots } from './type'
import { LayoutHeader } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlLayoutHeader = defineComponent(
  (_props: LayoutHeaderProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<LayoutHeaderExpose>()
    expose(exposed)
    return () => h(LayoutHeader, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlLayoutHeader', inheritAttrs: false, slots: Object as SlotsType<LayoutHeaderSlots> },
)

export default GlLayoutHeader as typeof GlLayoutHeader & {
  new (): InstanceType<typeof GlLayoutHeader> & LayoutHeaderExpose
}
</script>
