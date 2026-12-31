<script lang="ts">
import type { SlotsType } from 'vue'
import type { ListyExpose, ListyProps, ListySlots } from './type'
import { Listy } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlListy = defineComponent(
  (_props: ListyProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<ListyExpose>()
    expose(exposed)
    return () => h(Listy, { ...attrs, ref: setRef } as unknown as ListyProps, slots)
  },
  { name: 'GlListy', inheritAttrs: false, slots: Object as SlotsType<ListySlots> },
)

Object.assign(GlListy, { install: (app: import('vue').App) => app.component('GlListy', GlListy) })
export default GlListy as typeof GlListy & {
  install: (app: import('vue').App) => void
  new (): InstanceType<typeof GlListy> & ListyExpose
}
</script>
