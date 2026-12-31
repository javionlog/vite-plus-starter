<script lang="ts">
import type { SlotsType } from 'vue'
import type { StyleProviderProps, StyleProviderSlots } from './type'
import { StyleProvider } from 'antdv-next'
import { defineComponent, h } from 'vue'

export default defineComponent(
  (_props: StyleProviderProps, { attrs, slots }) =>
    () =>
      h(StyleProvider, attrs, slots),
  { name: 'GlStyleProvider', inheritAttrs: false, slots: Object as SlotsType<StyleProviderSlots> },
)
</script>
