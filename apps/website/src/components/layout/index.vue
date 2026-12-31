<script lang="ts">
import type { SlotsType } from 'vue'
import type { LayoutExpose, LayoutProps, LayoutSlots } from './type'
import { Layout } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlLayout = defineComponent(
  (_props: LayoutProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<LayoutExpose>()
    expose(exposed)
    return () => h(Layout, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlLayout', inheritAttrs: false, slots: Object as SlotsType<LayoutSlots> },
)

const component = GlLayout as typeof GlLayout & {
  new (): InstanceType<typeof GlLayout> & LayoutExpose
}
export default Object.assign(component, { install: Reflect.get(Layout, 'install') })
</script>
