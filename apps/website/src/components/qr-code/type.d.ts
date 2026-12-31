import type { QRCode, QRCodeProps as AntQRCodeProps, QRCodeRef } from 'antdv-next'

export type QRCodeProps = AntQRCodeProps
export type QRCodeSlots = InstanceType<typeof QRCode>['$slots']
export type QRCodeExpose = QRCodeRef
