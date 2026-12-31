<script lang="ts">
import type { SlotsType } from 'vue'
import type { RowExpose, RowProps, RowSlots } from './type'
import { Row } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlRow = defineComponent(
  (_props: RowProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<RowExpose>()
    expose(exposed)
    return () => h(Row, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlRow', inheritAttrs: false, slots: Object as SlotsType<RowSlots> },
)

const component = GlRow as typeof GlRow & {
  new (): InstanceType<typeof GlRow> & RowExpose
}
export default Object.assign(component, { install: Reflect.get(Row, 'install') })
</script>
