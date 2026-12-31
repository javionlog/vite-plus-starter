<script lang="ts">
import type { SlotsType } from 'vue'
import type { ConfigProviderProps, ConfigProviderSlots } from './type'
import { ConfigProvider } from 'antdv-next'
import { defineComponent, h } from 'vue'

const GlConfigProvider = defineComponent(
  (_props: ConfigProviderProps, { attrs, slots }) =>
    () =>
      h(ConfigProvider, attrs as ConfigProviderProps, slots),
  {
    name: 'GlConfigProvider',
    inheritAttrs: false,
    slots: Object as SlotsType<ConfigProviderSlots>,
  },
)

export default Object.assign(GlConfigProvider, {
  config: ConfigProvider.config,
  useConfig: ConfigProvider.useConfig,
  install: (app: import('vue').App) => app.component('GlConfigProvider', GlConfigProvider),
}) as typeof GlConfigProvider & {
  config: typeof ConfigProvider.config
  useConfig: typeof ConfigProvider.useConfig
  install: (app: import('vue').App) => void
}
</script>
