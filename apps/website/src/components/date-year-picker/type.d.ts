import type { DatePickerProps, DatePickerSlots } from 'antdv-next/date-picker'
import type { PickerRef } from 'antdv-next/date-picker/generate/interface'

export type DateYearPickerProps<
  ValueType = Extract<NonNullable<DatePickerProps['value']>, unknown[]>[number],
  IsMultiple extends boolean = boolean,
> = DatePickerProps<ValueType, IsMultiple> & {}
export type DateYearPickerSlots = DatePickerSlots & {}
export type DateYearPickerExpose = PickerRef & {}
