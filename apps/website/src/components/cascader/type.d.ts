import type {
  Cascader,
  CascaderProps as AntCascaderProps,
  CascaderSlots as AntCascaderSlots,
} from 'antdv-next'

type DefaultOptionType = NonNullable<AntCascaderProps['options']>[number]

export type CascaderProps<
  OptionType extends DefaultOptionType = DefaultOptionType,
  ValueField extends keyof OptionType = keyof OptionType,
  Multiple extends boolean = boolean,
> = AntCascaderProps<OptionType, ValueField, Multiple> & {}

export type CascaderSlots<OptionType extends DefaultOptionType = DefaultOptionType> =
  AntCascaderSlots<OptionType> & {}

export type CascaderExpose = Pick<InstanceType<typeof Cascader>, 'focus' | 'blur'> & {}
