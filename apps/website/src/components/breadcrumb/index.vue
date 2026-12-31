<script lang="ts">
import type { SlotsType } from 'vue'
import type { BreadcrumbExpose, BreadcrumbProps, BreadcrumbSlots } from './type'
import { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlBreadcrumb = defineComponent(
  (_props: BreadcrumbProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<BreadcrumbExpose>()
    expose(exposed)
    return () => h(Breadcrumb, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlBreadcrumb', inheritAttrs: false, slots: Object as SlotsType<BreadcrumbSlots> },
)

const component = GlBreadcrumb as typeof GlBreadcrumb & {
  new (): InstanceType<typeof GlBreadcrumb> & BreadcrumbExpose
}
export default Object.assign(component, {
  Item: BreadcrumbItem,
  Separator: BreadcrumbSeparator,
  install: Reflect.get(Breadcrumb, 'install'),
})
</script>
