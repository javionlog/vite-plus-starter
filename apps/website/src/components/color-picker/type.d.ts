import type { ColorPickerSlots as AntColorPickerSlots } from 'antdv-next'
import type { InternalColorPickerProps as AntColorPickerProps } from 'antdv-next/dist/color-picker/ColorPicker'

export type ColorPickerProps = AntColorPickerProps & {}
export type ColorPickerSlots = AntColorPickerSlots & {}
export type ColorPickerExpose = {
  focus: () => void
  blur: () => void
}
