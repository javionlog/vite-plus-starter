<script lang="ts">
import type { SlotsType } from 'vue'
import type { DateYearPickerExpose, DateYearPickerProps, DateYearPickerSlots } from './type'
import { DateYearPicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDateYearPicker = defineComponent(
  (_props: DateYearPickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DateYearPickerExpose>()
    expose(exposed)
    return () => h(DateYearPicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlDateYearPicker',
    inheritAttrs: false,
    slots: Object as SlotsType<DateYearPickerSlots>,
  },
)

export default GlDateYearPicker as typeof GlDateYearPicker & {
  new (): InstanceType<typeof GlDateYearPicker> & DateYearPickerExpose
}
</script>
