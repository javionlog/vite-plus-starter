import type {
  MonthPickerProps,
  DatePickerSlots as AntDatePickerSlots,
} from 'antdv-next/date-picker'
import type { PickerRef } from 'antdv-next/date-picker/generate/interface'

export type DateMonthPickerProps<
  ValueType = Extract<NonNullable<MonthPickerProps['value']>, unknown[]>[number],
> = MonthPickerProps<ValueType> & {}
export type DateMonthPickerSlots = AntDatePickerSlots & {}
export type DateMonthPickerExpose = PickerRef & {}
