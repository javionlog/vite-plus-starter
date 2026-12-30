import type {
  FormInstance,
  FormItemProps as AntFormItemProps,
  FormProps as AntFormProps,
} from 'antdv-next'
import type { Component, FunctionalComponent, VNode } from 'vue'
import type { AutoCompleteSlots } from '../auto-complete/type'
import type { CascaderPanelSlots } from '../cascader-panel/type'
import type { CascaderSlots } from '../cascader/type'
import type { CheckboxGroupSlots } from '../checkbox-group/type'
import type { CheckboxSlots } from '../checkbox/type'
import type { ColorPickerSlots } from '../color-picker/type'
import type { DateMonthPickerSlots } from '../date-month-picker/type'
import type { DatePickerSlots } from '../date-picker/type'
import type { DateQuarterPickerSlots } from '../date-quarter-picker/type'
import type { DateRangePickerSlots } from '../date-range-picker/type'
import type { DateWeekPickerSlots } from '../date-week-picker/type'
import type { DateYearPickerSlots } from '../date-year-picker/type'
import type { GridItemProps } from '../grid-item/type'
import type { GridProps } from '../grid/type'
import type { InputNumberSlots } from '../input-number/type'
import type { InputOTPSlots } from '../input-otp/type'
import type { InputPasswordSlots } from '../input-password/type'
import type { InputSearchSlots } from '../input-search/type'
import type { InputSlots } from '../input/type'
import type { MentionsSlots } from '../mentions/type'
import type { RadioGroupSlots } from '../radio-group/type'
import type { RadioSlots } from '../radio/type'
import type { RateSlots } from '../rate/type'
import type { SegmentedSlots } from '../segmented/type'
import type { SelectSlots } from '../select/type'
import type { SliderSlots } from '../slider/type'
import type { SwitchSlots } from '../switch/type'
import type { TextAreaSlots } from '../text-area/type'
import type { TimePickerSlots } from '../time-picker/type'
import type { TimeRangePickerSlots } from '../time-range-picker/type'
import type { TransferSlots } from '../transfer/type'
import type { TreeSelectSlots } from '../tree-select/type'
import type { UploadDraggerSlots } from '../upload-dragger/type'
import type { UploadSlots } from '../upload/type'
import type { components } from './components'

type FormComponent =
  | (Exclude<Component, FunctionalComponent<any>> & {
      is?: never
      shapeFlag?: never
    })
  | (() => VNode)

type ComponentSlots = {
  autoComplete: AutoCompleteSlots
  cascader: CascaderSlots
  cascaderPanel: CascaderPanelSlots
  checkbox: CheckboxSlots
  checkboxGroup: CheckboxGroupSlots
  colorPicker: ColorPickerSlots
  dateMonthPicker: DateMonthPickerSlots
  datePicker: DatePickerSlots
  dateQuarterPicker: DateQuarterPickerSlots
  dateRangePicker: DateRangePickerSlots
  dateWeekPicker: DateWeekPickerSlots
  dateYearPicker: DateYearPickerSlots
  input: InputSlots
  inputNumber: InputNumberSlots
  inputOTP: InputOTPSlots
  inputPassword: InputPasswordSlots
  inputSearch: InputSearchSlots
  mentions: MentionsSlots
  radio: RadioSlots
  radioGroup: RadioGroupSlots
  rate: RateSlots
  segmented: SegmentedSlots
  select: SelectSlots
  slider: SliderSlots
  switch: SwitchSlots
  textArea: TextAreaSlots
  timePicker: TimePickerSlots
  timeRangePicker: TimeRangePickerSlots
  transfer: TransferSlots
  treeSelect: TreeSelectSlots
  upload: UploadSlots
  uploadDragger: UploadDraggerSlots
}

type SlotsFor<K extends keyof typeof components> = K extends keyof ComponentSlots
  ? ComponentSlots[K]
  : Record<string, (...args: any[]) => any>

export type ComponentConfig =
  | {
      [K in keyof typeof components]: {
        is: K
        props?: InstanceType<(typeof components)[K]>['$props']
        slots?: Partial<SlotsFor<K>>
      }
    }[keyof typeof components]
  | {
      /** Explicitly render a functional component rather than a zero-argument render function. */
      is: FunctionalComponent<any, any, any>
      props?: Record<string, any>
      slots?: Record<string, (...args: any[]) => any>
    }

export type FormItemProps<Values = any> = AntFormItemProps<Values> & {
  name: NonNullable<AntFormItemProps<Values>['name']>
  /** Bare functions are render callbacks; pass functional components as { is: component }. */
  component?: keyof typeof components | ComponentConfig | FormComponent
  gridItem?: GridItemProps
}

export type FormProps<Values = Record<string, any>> = AntFormProps<Values> & {
  /**
   * Model fields are updated in place; use a deeply reactive object for interactive forms.
   * Set initial field values here, not with control props such as defaultValue or defaultChecked.
   */
  model?: AntFormProps<Values>['model']
  items?: FormItemProps<Values>[]
  grid?: GridProps
}

export type FormExpose<Values = any> = FormInstance<Values>
