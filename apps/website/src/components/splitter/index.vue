<script lang="ts">
import type { SlotsType } from 'vue'
import type { SplitterExpose, SplitterProps, SplitterSlots } from './type'
import { Splitter, SplitterPanel } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlSplitter = defineComponent(
  (_props: SplitterProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<SplitterExpose>()
    expose(exposed)
    return () => h(Splitter, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlSplitter', inheritAttrs: false, slots: Object as SlotsType<SplitterSlots> },
)

const component = GlSplitter as typeof GlSplitter & {
  new (): InstanceType<typeof GlSplitter> & SplitterExpose
}
export default Object.assign(component, {
  Panel: SplitterPanel,
  install: Reflect.get(Splitter, 'install'),
})
</script>
