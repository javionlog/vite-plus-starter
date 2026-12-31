<script lang="ts">
import type { SlotsType } from 'vue'
import type { UniqueProviderProps, UniqueProviderSlots } from './type'
import { UniqueProvider } from 'antdv-next'
import { defineComponent, h } from 'vue'

export default defineComponent(
  (_props: UniqueProviderProps, { attrs, slots }) =>
    () =>
      h(UniqueProvider, attrs, slots),
  {
    name: 'GlUniqueProvider',
    inheritAttrs: false,
    slots: Object as SlotsType<UniqueProviderSlots>,
  },
)
</script>
