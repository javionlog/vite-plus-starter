<script lang="ts">
import type { SlotsType } from 'vue'
import type { AutoCompleteExpose, AutoCompleteProps, AutoCompleteSlots } from './type'
import { AutoComplete } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlAutoComplete = defineComponent(
  (_props: AutoCompleteProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<AutoCompleteExpose>()
    expose(exposed)
    return () => h(AutoComplete, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlAutoComplete',
    inheritAttrs: false,
    slots: Object as SlotsType<AutoCompleteSlots>,
  },
)

export default GlAutoComplete as typeof GlAutoComplete & {
  new (): InstanceType<typeof GlAutoComplete> & AutoCompleteExpose
}
</script>
