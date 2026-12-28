<script lang="ts">
import type { SlotsType } from 'vue'
import type { TextAreaExpose, TextAreaProps, TextAreaSlots } from './type'
import { TextArea } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTextArea = defineComponent(
  (_props: TextAreaProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TextAreaExpose>()
    expose(exposed)
    return () => h(TextArea, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlTextArea',
    inheritAttrs: false,
    slots: Object as SlotsType<TextAreaSlots>,
  },
)

export default GlTextArea as typeof GlTextArea & {
  new (): InstanceType<typeof GlTextArea> & TextAreaExpose
}
</script>
