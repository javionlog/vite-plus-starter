import type {
  TreeSelect,
  TreeSelectProps as AntTreeSelectProps,
  TreeSelectSlots as AntTreeSelectSlots,
} from 'antdv-next'

export type TreeSelectProps = AntTreeSelectProps & {}
export type TreeSelectSlots = AntTreeSelectSlots & {}
export type TreeSelectExpose = Pick<
  InstanceType<typeof TreeSelect>,
  'focus' | 'blur' | 'scrollTo'
> & {}
