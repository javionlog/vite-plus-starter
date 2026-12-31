<script lang="ts">
import type { SlotsType } from 'vue'
import type { LayoutContentExpose, LayoutContentProps, LayoutContentSlots } from './type'
import { LayoutContent } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlLayoutContent = defineComponent(
  (_props: LayoutContentProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<LayoutContentExpose>()
    expose(exposed)
    return () => h(LayoutContent, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlLayoutContent', inheritAttrs: false, slots: Object as SlotsType<LayoutContentSlots> },
)

export default GlLayoutContent as typeof GlLayoutContent & {
  new (): InstanceType<typeof GlLayoutContent> & LayoutContentExpose
}
</script>
