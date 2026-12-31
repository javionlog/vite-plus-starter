<script lang="ts">
import type { SlotsType } from 'vue'
import type { CarouselExpose, CarouselProps, CarouselSlots } from './type'
import { Carousel } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCarousel = defineComponent(
  (_props: CarouselProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<CarouselExpose>()
    expose(exposed)
    return () => h(Carousel, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlCarousel', inheritAttrs: false, slots: Object as SlotsType<CarouselSlots> },
)

Object.assign(GlCarousel, {
  install: (app: import('vue').App) => app.component('GlCarousel', GlCarousel),
})
export default GlCarousel as typeof GlCarousel & {
  install: (app: import('vue').App) => void
  new (): InstanceType<typeof GlCarousel> & CarouselExpose
}
</script>
