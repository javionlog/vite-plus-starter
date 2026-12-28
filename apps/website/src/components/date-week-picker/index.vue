<script lang="ts">
import type { SlotsType } from 'vue'
import type { DateWeekPickerExpose, DateWeekPickerProps, DateWeekPickerSlots } from './type'
import { DateWeekPicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDateWeekPicker = defineComponent(
  (_props: DateWeekPickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DateWeekPickerExpose>()
    expose(exposed)
    return () => h(DateWeekPicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlDateWeekPicker',
    inheritAttrs: false,
    slots: Object as SlotsType<DateWeekPickerSlots>,
  },
)

export default GlDateWeekPicker as typeof GlDateWeekPicker & {
  new (): InstanceType<typeof GlDateWeekPicker> & DateWeekPickerExpose
}
</script>
