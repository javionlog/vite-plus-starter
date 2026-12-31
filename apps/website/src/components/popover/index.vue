<script lang="ts">
import type { SlotsType } from 'vue'
import type { PopoverExpose, PopoverProps, PopoverSlots } from './type'
import { Popover } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlPopover = defineComponent(
  (_props: PopoverProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<PopoverExpose>()
    expose(exposed)
    return () => h(Popover, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlPopover', inheritAttrs: false, slots: Object as SlotsType<PopoverSlots> },
)

export default Object.assign(GlPopover, {
  install: Popover.install,
  _InternalPanelDoNotUseOrYouWillBeFired: Popover._InternalPanelDoNotUseOrYouWillBeFired,
}) as typeof GlPopover &
  typeof Popover & {
    new (): InstanceType<typeof GlPopover> & PopoverExpose
  }
</script>
