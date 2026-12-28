<script lang="ts">
import type { SlotsType } from 'vue'
import type { TreeSelectExpose, TreeSelectProps, TreeSelectSlots } from './type'
import { TreeSelect } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTreeSelect = defineComponent(
  (_props: TreeSelectProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TreeSelectExpose>()
    expose(exposed)
    return () => h(TreeSelect, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlTreeSelect',
    inheritAttrs: false,
    slots: Object as SlotsType<TreeSelectSlots>,
  },
)

export default GlTreeSelect as typeof GlTreeSelect & {
  new (): InstanceType<typeof GlTreeSelect> & TreeSelectExpose
}
</script>
