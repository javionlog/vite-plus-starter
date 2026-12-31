<script lang="ts">
import type { SlotsType } from 'vue'
import type { StepsExpose, StepsProps, StepsSlots } from './type'
import { Steps } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSteps = defineComponent(
  (_props: StepsProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<StepsExpose>()
    expose(exposed)
    return () => h(Steps, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSteps', inheritAttrs: false, slots: Object as SlotsType<StepsSlots> },
)

const component = GlSteps as typeof GlSteps & {
  new (): InstanceType<typeof GlSteps> & StepsExpose
}
export default Object.assign(component, { install: Reflect.get(Steps, 'install') })
</script>
