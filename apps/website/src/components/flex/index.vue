<script lang="ts">
import type { SlotsType } from 'vue'
import type { FlexExpose, FlexProps, FlexSlots } from './type'
import { Flex } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlFlex = defineComponent(
  (_props: FlexProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<FlexExpose>()
    expose(exposed)
    return () => h(Flex, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlFlex', inheritAttrs: false, slots: Object as SlotsType<FlexSlots> },
)

const component = GlFlex as typeof GlFlex & {
  new (): InstanceType<typeof GlFlex> & FlexExpose
}
export default Object.assign(component, { install: Reflect.get(Flex, 'install') })
</script>
