import type { BreadcrumbItem, BreadcrumbItemProps as AntBreadcrumbItemProps } from 'antdv-next'

export type BreadcrumbItemProps = AntBreadcrumbItemProps
export type BreadcrumbItemSlots = InstanceType<typeof BreadcrumbItem>['$slots']
export type BreadcrumbItemExpose = object
