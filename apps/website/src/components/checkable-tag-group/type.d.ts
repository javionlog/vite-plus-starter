import type {
  CheckableTagGroupEmitsProps,
  CheckableTagGroupProps as AntCheckableTagGroupProps,
  CheckableTagGroupRef,
} from 'antdv-next/dist/tag/CheckableTagGroup'

export type CheckableTagGroupProps<Value = string | number> = AntCheckableTagGroupProps<Value> &
  CheckableTagGroupEmitsProps<Value>
export type CheckableTagGroupExpose = CheckableTagGroupRef
