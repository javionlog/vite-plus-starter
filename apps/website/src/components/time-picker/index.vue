<script lang="ts">
import type { SlotsType } from 'vue'
import type { TimePickerExpose, TimePickerProps, TimePickerSlots } from './type'
import { TimePicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTimePicker = defineComponent(
  (_props: TimePickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TimePickerExpose>()
    expose(exposed)
    return () => h(TimePicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlTimePicker',
    inheritAttrs: false,
    slots: Object as SlotsType<TimePickerSlots>,
  },
)

export default GlTimePicker as typeof GlTimePicker & {
  new (): InstanceType<typeof GlTimePicker> & TimePickerExpose
}
</script>
