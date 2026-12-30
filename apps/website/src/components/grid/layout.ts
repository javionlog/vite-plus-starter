import type { ComputedRef, InjectionKey } from 'vue'
import type { ScreenSizeKey } from '@/constants'
import type { GridItemProps } from '../grid-item/type'
import type { GridProps } from './type'

export const gridColumnsKey: InjectionKey<ComputedRef<number>> = Symbol('gridColumns')

const defaultColumns: Record<ScreenSizeKey, number> = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 5,
  '2xl': 6,
}

export function resolveColumns(columns: GridProps['columns'], breakpoint: ScreenSizeKey) {
  if (columns === undefined) return defaultColumns[breakpoint]
  return typeof columns === 'object' ? columns[breakpoint] : columns
}

export function clampGridColumn(gridColumn: string | undefined, columns: number) {
  const match = gridColumn?.match(/^\s*span\s+([1-9]\d*)\s*$/i)
  if (!match) return gridColumn
  return Number(match[1]) > columns ? `span ${columns}` : gridColumn
}

export function createGridLayout(columns: number, collapsedRows: number) {
  let row = 0
  let used = 0

  return (item: GridItemProps) => {
    const span = Math.max(1, Math.min(item.column?.span ?? 1, columns))
    const offset = Math.max(0, Math.min(item.column?.offset ?? 0, columns - span))
    const width = span + offset
    const gridColumn = clampGridColumn(item.gridColumn, columns)
    const explicitSpan = gridColumn?.match(/^\s*span\s+([1-9]\d*)\s*$/i)
    const layoutWidth = explicitSpan ? Number(explicitSpan[1]) : width

    if (!item.hidden) {
      if (used + layoutWidth > columns) {
        row++
        used = 0
      }
      used += layoutWidth
    }

    return { span, offset, width, gridColumn, hidden: !item.hidden && row >= collapsedRows }
  }
}
