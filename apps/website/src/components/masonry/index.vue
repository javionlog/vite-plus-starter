<script lang="ts">
import type { PublicProps, SlotsType } from 'vue'
import type { MasonryExpose, MasonryProps, MasonrySlots } from './type'
import { Masonry } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlMasonry = defineComponent(
  (_props: MasonryProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<MasonryExpose>()
    expose(exposed)
    return () => h(Masonry, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlMasonry', inheritAttrs: false, slots: Object as SlotsType<MasonrySlots> },
)

Object.assign(GlMasonry, {
  install: (app: import('vue').App) => app.component('GlMasonry', GlMasonry),
})
export default GlMasonry as typeof GlMasonry &
  typeof Masonry & {
    new <T = any>(
      props: MasonryProps<T>,
    ): {
      $props: MasonryProps<T> & PublicProps
      $slots: MasonrySlots<T>
    } & MasonryExpose
  }
</script>
