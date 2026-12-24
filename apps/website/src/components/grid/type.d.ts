import type { ScreenSizeKey } from '@/constants'

type Columns = Record<ScreenSizeKey, number>

export type GridProps = {
  columns?: Columns | number
  justifyContent?: 'start' | 'end' | 'center' | 'stretch'
  alignItems?: 'start' | 'end' | 'center' | 'stretch'
  gap?: number | number[]
  collapsed?: boolean
  maxRows?: number
}
