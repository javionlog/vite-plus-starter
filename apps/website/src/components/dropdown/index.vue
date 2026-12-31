<script lang="ts">
import type { SlotsType } from 'vue'
import type { DropdownExpose, DropdownProps, DropdownSlots } from './type'
import { Dropdown } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDropdown = defineComponent(
  (_props: DropdownProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DropdownExpose>()
    expose(exposed)
    return () => h(Dropdown, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlDropdown', inheritAttrs: false, slots: Object as SlotsType<DropdownSlots> },
)

const component = GlDropdown as typeof GlDropdown & {
  new (): InstanceType<typeof GlDropdown> & DropdownExpose
}
export default Object.assign(component, {
  _InternalPanelDoNotUseOrYouWillBeFired: Reflect.get(
    Dropdown,
    '_InternalPanelDoNotUseOrYouWillBeFired',
  ),
  install: Reflect.get(Dropdown, 'install'),
})
</script>
