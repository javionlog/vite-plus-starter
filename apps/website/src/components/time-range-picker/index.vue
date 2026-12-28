<script lang="ts">
import type { SlotsType } from 'vue'
import type { TimeRangePickerExpose, TimeRangePickerProps, TimeRangePickerSlots } from './type'
import { TimeRangePicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTimeRangePicker = defineComponent(
  (_props: TimeRangePickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TimeRangePickerExpose>()
    expose(exposed)
    return () => h(TimeRangePicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlTimeRangePicker',
    inheritAttrs: false,
    slots: Object as SlotsType<TimeRangePickerSlots>,
  },
)

export default GlTimeRangePicker as typeof GlTimeRangePicker & {
  new (): InstanceType<typeof GlTimeRangePicker> & TimeRangePickerExpose
}
</script>
