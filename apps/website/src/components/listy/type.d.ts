import type { Listy, ListyProps as AntListyProps, ListyRef } from 'antdv-next'

export type ListyProps = AntListyProps & InstanceType<typeof Listy>['$props']
export type ListySlots = InstanceType<typeof Listy>['$slots']
export type ListyExpose = ListyRef
