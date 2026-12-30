import type { ScreenSizeKey } from '@/constants'

type Columns = Record<ScreenSizeKey, number>

export type GridProps = {
  columns?: Columns | number
  justifyContent?: 'start' | 'end' | 'center' | 'stretch'
  alignItems?: 'start' | 'end' | 'center' | 'stretch'
  gap?: number | number[]
  collapsed?: boolean
  collapsedRows?: number
}

/**
 * Grid slot APIs:
 * - getItemProps is sequential and requires all items to be evaluated in order during the Grid slot render.
 * - getItemsProps calculates a complete list independently and is safe in independently updating children.
 */
