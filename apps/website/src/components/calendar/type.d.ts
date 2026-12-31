import type { Calendar, CalendarRef } from 'antdv-next'

export type CalendarProps = InstanceType<typeof Calendar>['$props']
export type CalendarSlots = InstanceType<typeof Calendar>['$slots']
export type CalendarExpose = CalendarRef
