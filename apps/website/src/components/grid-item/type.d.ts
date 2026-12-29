type Column = {
  span?: number
  offset?: number
}

export type GridItemProps = {
  column?: Column
  hidden?: boolean
  /** In GlGrid, `span N` is clamped to the column count; other placements use column for collapse. */
  gridColumn?: string
  marginLeft?: string
}
