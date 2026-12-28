<script lang="ts">
import type { SlotsType } from 'vue'
import type { DatePickerExpose, DatePickerProps, DatePickerSlots } from './type'
import { DatePicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDatePicker = defineComponent(
  (_props: DatePickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DatePickerExpose>()
    expose(exposed)
    return () => h(DatePicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlDatePicker',
    inheritAttrs: false,
    slots: Object as SlotsType<DatePickerSlots>,
  },
)

export default GlDatePicker as typeof GlDatePicker & {
  new (): InstanceType<typeof GlDatePicker> & DatePickerExpose
}
</script>
