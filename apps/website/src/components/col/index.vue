<script lang="ts">
import type { SlotsType } from 'vue'
import type { ColExpose, ColProps, ColSlots } from './type'
import { Col } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCol = defineComponent(
  (_props: ColProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ColExpose>()
    expose(exposed)
    return () => h(Col, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlCol', inheritAttrs: false, slots: Object as SlotsType<ColSlots> },
)

const component = GlCol as typeof GlCol & {
  new (): InstanceType<typeof GlCol> & ColExpose
}
export default Object.assign(component, { install: Reflect.get(Col, 'install') })
</script>
