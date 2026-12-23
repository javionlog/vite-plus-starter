import type {
  UploadRef,
  UploadProps as AntUploadProps,
  UploadSlots as AntUploadSlots,
} from 'antdv-next'

export type UploadProps = AntUploadProps
export type UploadSlots = AntUploadSlots
export type UploadExpose<T = any> = UploadRef<T>
