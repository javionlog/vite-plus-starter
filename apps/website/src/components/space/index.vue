<script lang="ts">
import type { SlotsType } from 'vue'
import type { SpaceExpose, SpaceProps, SpaceSlots } from './type'
import { Space } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSpace = defineComponent(
  (_props: SpaceProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SpaceExpose>()
    expose(exposed)
    return () => h(Space, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSpace', inheritAttrs: false, slots: Object as SlotsType<SpaceSlots> },
)

const component = GlSpace as typeof GlSpace & {
  new (): InstanceType<typeof GlSpace> & SpaceExpose
}
export default Object.assign(component, { install: Reflect.get(Space, 'install') })
</script>
