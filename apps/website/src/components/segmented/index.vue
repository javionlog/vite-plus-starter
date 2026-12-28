<script lang="ts">
import type { SlotsType } from 'vue'
import type { SegmentedExpose, SegmentedProps, SegmentedSlots } from './type'
import { Segmented } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSegmented = defineComponent(
  (_props: SegmentedProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SegmentedExpose>()
    expose(exposed)
    return () => h(Segmented, { ...attrs, ref: setRef } as unknown as SegmentedProps, slots)
  },
  {
    name: 'GlSegmented',
    inheritAttrs: false,
    slots: Object as SlotsType<SegmentedSlots>,
  },
)

export default GlSegmented as typeof GlSegmented & {
  new (): InstanceType<typeof GlSegmented> & SegmentedExpose
}
</script>
