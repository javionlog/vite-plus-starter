<script lang="ts">
import type { SlotsType } from 'vue'
import type { TourExpose, TourProps, TourSlots } from './type'
import { Tour } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTour = defineComponent(
  (_props: TourProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TourExpose>()
    expose(exposed)
    return () => h(Tour, { ...attrs, ref: setRef } as TourProps, slots)
  },
  { name: 'GlTour', inheritAttrs: false, slots: Object as SlotsType<TourSlots> },
)

Object.assign(GlTour, {
  install: (app: import('vue').App) => app.component('GlTour', GlTour),
  _InternalPanelDoNotUseOrYouWillBeFired: Reflect.get(
    Tour,
    '_InternalPanelDoNotUseOrYouWillBeFired',
  ),
})
export default GlTour as typeof GlTour & {
  install: (app: import('vue').App) => void
  _InternalPanelDoNotUseOrYouWillBeFired: unknown
  new (): InstanceType<typeof GlTour> & TourExpose
}
</script>
