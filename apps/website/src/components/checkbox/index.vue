<script lang="ts">
import type { SlotsType } from 'vue'
import type { CheckboxExpose, CheckboxProps, CheckboxSlots } from './type'
import { Checkbox } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCheckbox = defineComponent(
  (_props: CheckboxProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<CheckboxExpose>()
    expose(exposed)
    return () => h(Checkbox, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlCheckbox',
    inheritAttrs: false,
    slots: Object as SlotsType<CheckboxSlots>,
  },
)

export default GlCheckbox as typeof GlCheckbox & {
  new (): InstanceType<typeof GlCheckbox> & CheckboxExpose
}
</script>
