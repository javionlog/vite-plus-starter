import type {
  DatePickerProps as AntDatePickerProps,
  DatePickerSlots as AntDatePickerSlots,
} from 'antdv-next/date-picker'
import type { PickerRef } from 'antdv-next/date-picker/generate/interface'

export type DatePickerProps<
  ValueType = Extract<NonNullable<AntDatePickerProps['value']>, unknown[]>[number],
  IsMultiple extends boolean = boolean,
> = AntDatePickerProps<ValueType, IsMultiple> & {}
export type DatePickerSlots = AntDatePickerSlots & {}
export type DatePickerExpose = PickerRef & {}
