<script lang="ts">
import type { SlotsType } from 'vue'
import type { InputExpose, InputProps, InputSlots } from './type'
import { Input } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlInput = defineComponent(
  (_props: InputProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<InputExpose>()
    expose(exposed)
    return () => h(Input, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlInput',
    inheritAttrs: false,
    slots: Object as SlotsType<InputSlots>,
  },
)

export default GlInput as typeof GlInput & {
  new (): InstanceType<typeof GlInput> & InputExpose
}
</script>
