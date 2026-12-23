import type {
  UploadRef,
  UploadDraggerProps as AntUploadDraggerProps,
  UploadSlots as AntUploadDraggerSlots,
} from 'antdv-next'

export type UploadDraggerProps = AntUploadDraggerProps & {}
export type UploadDraggerSlots = AntUploadDraggerSlots & {}
export type UploadDraggerExpose<T = any> = UploadRef<T>
