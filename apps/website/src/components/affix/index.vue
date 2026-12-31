<script lang="ts">
import type { SlotsType } from 'vue'
import type { AffixExpose, AffixProps, AffixSlots } from './type'
import { Affix } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlAffix = defineComponent(
  (_props: AffixProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<AffixExpose>()
    expose(exposed)
    return () => h(Affix, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlAffix', inheritAttrs: false, slots: Object as SlotsType<AffixSlots> },
)

const component = GlAffix as typeof GlAffix & {
  new (): InstanceType<typeof GlAffix> & AffixExpose
}
export default Object.assign(component, { install: Reflect.get(Affix, 'install') })
</script>
