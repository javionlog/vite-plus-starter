<script lang="ts">
import type { SlotsType } from 'vue'
import type { ProgressExpose, ProgressProps, ProgressSlots } from './type'
import { Progress } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlProgress = defineComponent(
  (_props: ProgressProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ProgressExpose>()
    expose(exposed)
    return () => h(Progress, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlProgress', inheritAttrs: false, slots: Object as SlotsType<ProgressSlots> },
)

export default GlProgress as typeof GlProgress & {
  new (): InstanceType<typeof GlProgress> & ProgressExpose
}
</script>
