import type { LayoutProps } from 'antdv-next'
import type { VNodeChild } from 'vue'

export type LayoutContentProps = LayoutProps
export type LayoutContentSlots = { default?: () => VNodeChild }
export type LayoutContentExpose = object
