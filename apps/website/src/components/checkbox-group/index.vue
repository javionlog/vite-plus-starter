<script lang="ts">
import type { SlotsType } from 'vue'
import type { CheckboxGroupExpose, CheckboxGroupProps, CheckboxGroupSlots } from './type'
import { CheckboxGroup } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCheckboxGroup = defineComponent(
  (_props: CheckboxGroupProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<CheckboxGroupExpose>()
    expose(exposed)
    return () => h(CheckboxGroup, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlCheckboxGroup',
    inheritAttrs: false,
    slots: Object as SlotsType<CheckboxGroupSlots>,
  },
)

export default GlCheckboxGroup as typeof GlCheckboxGroup & {
  new (): InstanceType<typeof GlCheckboxGroup> & CheckboxGroupExpose
}
</script>
