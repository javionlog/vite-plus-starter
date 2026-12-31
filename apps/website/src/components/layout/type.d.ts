import type { LayoutProps as AntLayoutProps } from 'antdv-next'
import type { VNodeChild } from 'vue'

export type LayoutProps = AntLayoutProps
export type LayoutSlots = { default?: () => VNodeChild }
export type LayoutExpose = object
