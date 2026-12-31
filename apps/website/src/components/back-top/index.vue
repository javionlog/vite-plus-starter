<script lang="ts">
import type { SlotsType } from 'vue'
import type { BackTopExpose, BackTopProps, BackTopSlots } from './type'
import { BackTop } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlBackTop = defineComponent(
  (_props: BackTopProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<BackTopExpose>()
    expose(exposed)
    return () => h(BackTop, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlBackTop', inheritAttrs: false, slots: Object as SlotsType<BackTopSlots> },
)

export default GlBackTop as typeof GlBackTop & {
  new (): InstanceType<typeof GlBackTop> & BackTopExpose
}
</script>
