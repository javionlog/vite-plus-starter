<script lang="ts">
import type { SlotsType } from 'vue'
import type { EmptyExpose, EmptyProps, EmptySlots } from './type'
import { Empty } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlEmpty = defineComponent(
  (_props: EmptyProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<EmptyExpose>()
    expose(exposed)
    return () => h(Empty, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlEmpty', inheritAttrs: false, slots: Object as SlotsType<EmptySlots> },
)

export default Object.assign(GlEmpty, {
  PRESENTED_IMAGE_DEFAULT: Empty.PRESENTED_IMAGE_DEFAULT,
  PRESENTED_IMAGE_SIMPLE: Empty.PRESENTED_IMAGE_SIMPLE,
  install: (Empty as typeof Empty & { install: (app: import('vue').App) => void }).install,
}) as unknown as typeof GlEmpty &
  typeof Empty & {
    new (): InstanceType<typeof GlEmpty> & EmptyExpose
  }
</script>
