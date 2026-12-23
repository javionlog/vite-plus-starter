import type { SelectProps as AntSelectProps, SelectSlots as AntSelectSlots } from 'antdv-next'

export type SelectProps = AntSelectProps & {}
export type SelectSlots = AntSelectSlots & {}

export type SelectExpose = {
  focus: () => void
  blur: () => void
  scrollTo: (arg: any) => void
}
