import type { WeekPickerProps, DatePickerSlots } from 'antdv-next/date-picker'
import type { PickerRef } from 'antdv-next/date-picker/generate/interface'

export type DateWeekPickerProps<
  ValueType = Extract<NonNullable<WeekPickerProps['value']>, unknown[]>[number],
> = WeekPickerProps<ValueType> & {}
export type DateWeekPickerSlots = DatePickerSlots & {}
export type DateWeekPickerExpose = PickerRef & {}
