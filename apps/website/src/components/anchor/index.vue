<script lang="ts">
import type { SlotsType } from 'vue'
import type { AnchorExpose, AnchorProps, AnchorSlots } from './type'
import { Anchor } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlAnchor = defineComponent(
  (_props: AnchorProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<AnchorExpose>()
    expose(exposed)
    return () => h(Anchor, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlAnchor', inheritAttrs: false, slots: Object as SlotsType<AnchorSlots> },
)

const component = GlAnchor as typeof GlAnchor & {
  new (): InstanceType<typeof GlAnchor> & AnchorExpose
}
export default Object.assign(component, { install: Reflect.get(Anchor, 'install') })
</script>
