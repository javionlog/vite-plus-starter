<script lang="ts">
import type { SlotsType } from 'vue'
import type { TabsExpose, TabsProps, TabsSlots } from './type'
import { Tabs } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTabs = defineComponent(
  (_props: TabsProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TabsExpose>()
    expose(exposed)
    return () => h(Tabs, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlTabs',
    inheritAttrs: false,
    slots: Object as SlotsType<TabsSlots>,
  },
)

export default GlTabs as typeof GlTabs & {
  new (): InstanceType<typeof GlTabs> & TabsExpose
}
</script>
