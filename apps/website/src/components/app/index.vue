<script lang="ts">
import type { SlotsType } from 'vue'
import type { AppExpose, AppProps, AppSlots } from './type'
import { App } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlApp = defineComponent(
  (_props: AppProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<AppExpose>()
    expose(exposed)
    return () => h(App, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlApp', inheritAttrs: false, slots: Object as SlotsType<AppSlots> },
)

export default Object.assign(GlApp, {
  useApp: App.useApp,
  install: (app: import('vue').App) => app.component('GlApp', GlApp),
}) as unknown as typeof GlApp & {
  useApp: typeof App.useApp
  install: (app: import('vue').App) => void
  new (): InstanceType<typeof GlApp> & AppExpose
}
</script>
