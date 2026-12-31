<script lang="ts">
import type { SlotsType } from 'vue'
import type { LayoutFooterExpose, LayoutFooterProps, LayoutFooterSlots } from './type'
import { LayoutFooter } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlLayoutFooter = defineComponent(
  (_props: LayoutFooterProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<LayoutFooterExpose>()
    expose(exposed)
    return () => h(LayoutFooter, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlLayoutFooter', inheritAttrs: false, slots: Object as SlotsType<LayoutFooterSlots> },
)

export default GlLayoutFooter as typeof GlLayoutFooter & {
  new (): InstanceType<typeof GlLayoutFooter> & LayoutFooterExpose
}
</script>
