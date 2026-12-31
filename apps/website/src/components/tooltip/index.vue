<script lang="ts">
import type { SlotsType } from 'vue'
import type { TooltipExpose, TooltipProps, TooltipSlots } from './type'
import { Tooltip } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTooltip = defineComponent(
  (_props: TooltipProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TooltipExpose>()
    expose(exposed)
    return () => h(Tooltip, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlTooltip', inheritAttrs: false, slots: Object as SlotsType<TooltipSlots> },
)

export default Object.assign(GlTooltip, {
  install: (Tooltip as typeof Tooltip & { install: (app: import('vue').App) => void }).install,
  UniqueProvider: Tooltip.UniqueProvider,
  _InternalPanelDoNotUseOrYouWillBeFired: Tooltip._InternalPanelDoNotUseOrYouWillBeFired,
}) as unknown as typeof GlTooltip &
  typeof Tooltip & {
    new (): InstanceType<typeof GlTooltip> & TooltipExpose
  }
</script>
