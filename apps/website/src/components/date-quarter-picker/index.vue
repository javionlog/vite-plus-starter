<script lang="ts">
import type { SlotsType } from 'vue'
import type {
  DateQuarterPickerExpose,
  DateQuarterPickerProps,
  DateQuarterPickerSlots,
} from './type'
import { DateQuarterPicker } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlDateQuarterPicker = defineComponent(
  (_props: DateQuarterPickerProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<DateQuarterPickerExpose>()
    expose(exposed)
    return () => h(DateQuarterPicker, { ...attrs, ref: setRef }, slots)
  },
  {
    name: 'GlDateQuarterPicker',
    inheritAttrs: false,
    slots: Object as SlotsType<DateQuarterPickerSlots>,
  },
)

export default GlDateQuarterPicker as typeof GlDateQuarterPicker & {
  new (): InstanceType<typeof GlDateQuarterPicker> & DateQuarterPickerExpose
}
</script>
