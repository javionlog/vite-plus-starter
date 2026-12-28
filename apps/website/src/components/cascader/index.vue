<script lang="ts">
import type { SlotsType } from 'vue'
import type { CascaderExpose, CascaderProps, CascaderSlots } from './type'
import { Cascader } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCascader = defineComponent(
  (_props: CascaderProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<CascaderExpose>()
    expose(exposed)
    return () => h(Cascader, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlCascader',
    inheritAttrs: false,
    slots: Object as SlotsType<CascaderSlots>,
  },
)

export default GlCascader as typeof GlCascader & {
  new (): InstanceType<typeof GlCascader> & CascaderExpose
}
</script>
