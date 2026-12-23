import type { RangePickerProps } from 'antdv-next/date-picker'
import type { RangePickerSlots } from 'antdv-next/date-picker/generate/generateRangePicker'
import type { PickerRef } from 'antdv-next/date-picker/generate/interface'

export type DateRangePickerProps = RangePickerProps & {}
export type DateRangePickerSlots<
  CurrentType = Parameters<NonNullable<RangePickerSlots['cellRender']>>[0]['current'],
> = RangePickerSlots<CurrentType> & {}
export type DateRangePickerExpose = PickerRef & {}
