<script lang="ts">
import type { SlotsType } from 'vue'
import type { FloatButtonExpose, FloatButtonProps, FloatButtonSlots } from './type'
import { FloatButton } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'
import GlBackTop from '../back-top/index.vue'
import GlFloatButtonGroup from '../float-button-group/index.vue'

const GlFloatButton = defineComponent(
  (_props: FloatButtonProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<FloatButtonExpose>()
    expose(exposed)
    return () => h(FloatButton, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlFloatButton', inheritAttrs: false, slots: Object as SlotsType<FloatButtonSlots> },
)

Object.assign(GlFloatButton, {
  BackTop: GlBackTop,
  Group: GlFloatButtonGroup,
  install: (app: import('vue').App) => {
    app.component('GlFloatButton', GlFloatButton)
    app.component('GlFloatButtonGroup', GlFloatButtonGroup)
    app.component('GlBackTop', GlBackTop)
  },
  _InternalPanelDoNotUseOrYouWillBeFired: Reflect.get(
    FloatButton,
    '_InternalPanelDoNotUseOrYouWillBeFired',
  ),
})
export default GlFloatButton as typeof GlFloatButton & {
  BackTop: typeof GlBackTop
  Group: typeof GlFloatButtonGroup
  install: (app: import('vue').App) => void
  _InternalPanelDoNotUseOrYouWillBeFired: unknown
  new (): InstanceType<typeof GlFloatButton> & FloatButtonExpose
}
</script>
