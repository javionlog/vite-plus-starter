import type {
  CascaderPanelProps as AntCascaderPanelProps,
  CascaderPanelSlots as AntCascaderPanelSlots,
  CascaderProps,
} from 'antdv-next'

type CascaderPanelDefaultOptionType = NonNullable<CascaderProps['options']>[number]

export type CascaderPanelProps<
  OptionType extends CascaderPanelDefaultOptionType = CascaderPanelDefaultOptionType,
  ValueField extends keyof OptionType = keyof OptionType,
  Multiple extends boolean = boolean,
> = AntCascaderPanelProps<OptionType, ValueField, Multiple> & {}

export type CascaderPanelSlots = AntCascaderPanelSlots & {}
export type CascaderPanelExpose = object
