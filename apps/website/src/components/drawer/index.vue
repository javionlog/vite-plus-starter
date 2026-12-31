<script lang="ts">
import type { SlotsType } from 'vue'
import type { DrawerExpose, DrawerProps, DrawerSlots } from './type'
import { Drawer } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDrawer = defineComponent(
  (_props: DrawerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DrawerExpose>()
    expose(exposed)
    return () => h(Drawer, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlDrawer', inheritAttrs: false, slots: Object as SlotsType<DrawerSlots> },
)

export default Object.assign(GlDrawer, {
  install: (Drawer as typeof Drawer & { install: (app: import('vue').App) => void }).install,
  _InternalPanelDoNotUseOrYouWillBeFired: (
    Drawer as typeof Drawer & {
      _InternalPanelDoNotUseOrYouWillBeFired: unknown
    }
  )._InternalPanelDoNotUseOrYouWillBeFired,
}) as unknown as typeof GlDrawer & { new (): InstanceType<typeof GlDrawer> & DrawerExpose }
</script>
