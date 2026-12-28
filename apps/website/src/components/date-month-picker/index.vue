<script lang="ts">
import type { SlotsType } from 'vue'
import type { DateMonthPickerExpose, DateMonthPickerProps, DateMonthPickerSlots } from './type'
import { DateMonthPicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDateMonthPicker = defineComponent(
  (_props: DateMonthPickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DateMonthPickerExpose>()
    expose(exposed)
    return () => h(DateMonthPicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlDateMonthPicker',
    inheritAttrs: false,
    slots: Object as SlotsType<DateMonthPickerSlots>,
  },
)

export default GlDateMonthPicker as typeof GlDateMonthPicker & {
  new (): InstanceType<typeof GlDateMonthPicker> & DateMonthPickerExpose
}
</script>
