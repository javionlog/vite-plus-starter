<script lang="ts">
import type { SlotsType } from 'vue'
import type { DividerExpose, DividerProps, DividerSlots } from './type'
import { Divider } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDivider = defineComponent(
  (_props: DividerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DividerExpose>()
    expose(exposed)
    return () => h(Divider, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlDivider', inheritAttrs: false, slots: Object as SlotsType<DividerSlots> },
)

const component = GlDivider as typeof GlDivider & {
  new (): InstanceType<typeof GlDivider> & DividerExpose
}
export default Object.assign(component, { install: Reflect.get(Divider, 'install') })
</script>
