<script lang="ts">
import type { SlotsType } from 'vue'
import type { FloatButtonGroupExpose, FloatButtonGroupProps, FloatButtonGroupSlots } from './type'
import { FloatButtonGroup } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlFloatButtonGroup = defineComponent(
  (_props: FloatButtonGroupProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<FloatButtonGroupExpose>()
    expose(exposed)
    return () => h(FloatButtonGroup, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlFloatButtonGroup',
    inheritAttrs: false,
    slots: Object as SlotsType<FloatButtonGroupSlots>,
  },
)

export default GlFloatButtonGroup as typeof GlFloatButtonGroup & {
  new (): InstanceType<typeof GlFloatButtonGroup> & FloatButtonGroupExpose
}
</script>
