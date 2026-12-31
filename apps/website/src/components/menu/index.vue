<script lang="ts">
import type { SlotsType } from 'vue'
import type { MenuExpose, MenuProps, MenuSlots } from './type'
import { Menu } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlMenu = defineComponent(
  (_props: MenuProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<MenuExpose>()
    expose(exposed)
    return () => h(Menu, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlMenu', inheritAttrs: false, slots: Object as SlotsType<MenuSlots> },
)

const component = GlMenu as typeof GlMenu & { new (): InstanceType<typeof GlMenu> & MenuExpose }
export default Object.assign(component, {
  Item: Menu.Item,
  ItemGroup: Menu.ItemGroup,
  Divider: Menu.Divider,
  SubMenu: Menu.SubMenu,
  install: Reflect.get(Menu, 'install'),
})
</script>
