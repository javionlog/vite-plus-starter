<script lang="ts">
import type { SlotsType } from 'vue'
import type { BorderBeamExpose, BorderBeamProps, BorderBeamSlots } from './type'
import { BorderBeam } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlBorderBeam = defineComponent(
  (_props: BorderBeamProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<BorderBeamExpose>()
    expose(exposed)
    return () => h(BorderBeam, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlBorderBeam', inheritAttrs: false, slots: Object as SlotsType<BorderBeamSlots> },
)

Object.assign(GlBorderBeam, {
  install: (app: import('vue').App) => app.component('GlBorderBeam', GlBorderBeam),
})
export default GlBorderBeam as typeof GlBorderBeam & {
  install: (app: import('vue').App) => void
  new (): InstanceType<typeof GlBorderBeam> & BorderBeamExpose
}
</script>
