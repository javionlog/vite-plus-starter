<script lang="ts">
import type { SlotsType } from 'vue'
import type { InputSearchExpose, InputSearchProps, InputSearchSlots } from './type'
import { InputSearch } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlInputSearch = defineComponent(
  (_props: InputSearchProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<InputSearchExpose>()
    expose(exposed)
    return () => h(InputSearch, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlInputSearch',
    inheritAttrs: false,
    slots: Object as SlotsType<InputSearchSlots>,
  },
)

export default GlInputSearch as typeof GlInputSearch & {
  new (): InstanceType<typeof GlInputSearch> & InputSearchExpose
}
</script>
