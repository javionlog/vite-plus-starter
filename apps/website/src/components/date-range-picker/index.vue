<script lang="ts">
import type { SlotsType } from 'vue'
import type { DateRangePickerExpose, DateRangePickerProps, DateRangePickerSlots } from './type'
import { DateRangePicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDateRangePicker = defineComponent(
  (_props: DateRangePickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DateRangePickerExpose>()
    expose(exposed)
    return () => h(DateRangePicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlDateRangePicker',
    inheritAttrs: false,
    slots: Object as SlotsType<DateRangePickerSlots>,
  },
)

export default GlDateRangePicker as typeof GlDateRangePicker & {
  new (): InstanceType<typeof GlDateRangePicker> & DateRangePickerExpose
}
</script>
