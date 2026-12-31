<script lang="ts">
import type { SlotsType } from 'vue'
import type { InputGroupExpose, InputGroupProps, InputGroupSlots } from './type'
import { InputGroup } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlInputGroup = defineComponent(
  (_props: InputGroupProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<InputGroupExpose>()
    expose(exposed)
    return () => h(InputGroup, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlInputGroup', inheritAttrs: false, slots: Object as SlotsType<InputGroupSlots> },
)

export default GlInputGroup as typeof GlInputGroup & {
  new (): InstanceType<typeof GlInputGroup> & InputGroupExpose
}
</script>
