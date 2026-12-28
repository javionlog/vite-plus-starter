<script lang="ts">
import type { SlotsType } from 'vue'
import type { SelectExpose, SelectProps, SelectSlots } from './type'
import { Select } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSelect = defineComponent(
  (_props: SelectProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SelectExpose>()
    expose(exposed)
    return () => h(Select, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlSelect',
    inheritAttrs: false,
    slots: Object as SlotsType<SelectSlots>,
  },
)

export default GlSelect as typeof GlSelect & {
  new (): InstanceType<typeof GlSelect> & SelectExpose
}
</script>
