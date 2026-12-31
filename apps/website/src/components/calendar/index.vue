<script lang="ts">
import type { SlotsType } from 'vue'
import type { CalendarExpose, CalendarProps, CalendarSlots } from './type'
import { Calendar } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlCalendar = defineComponent(
  (_props: CalendarProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<CalendarExpose>()
    expose(exposed)
    return () => h(Calendar, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlCalendar', inheritAttrs: false, slots: Object as SlotsType<CalendarSlots> },
)

Object.assign(GlCalendar, {
  generateCalendar: Calendar.generateCalendar,
  install: (app: import('vue').App) => app.component('GlCalendar', GlCalendar),
})
export default GlCalendar as typeof GlCalendar &
  Pick<typeof Calendar, 'generateCalendar'> & {
    install: (app: import('vue').App) => void
    new (): InstanceType<typeof GlCalendar> & CalendarExpose
  }
</script>
