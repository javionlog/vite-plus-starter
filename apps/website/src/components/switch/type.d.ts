import type { SwitchProps as AntSwitchProps, SwitchSlots as AntSwitchSlots } from 'antdv-next'

export type SwitchProps = AntSwitchProps & {}
export type SwitchSlots = AntSwitchSlots & {}
export type SwitchExpose = {
  focus: () => void
  blur: () => void
  nativeElement: unknown
}
