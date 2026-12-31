<script lang="ts">
import type { TableExpose, TableProps } from './type'
import { Table, TableSummaryCell, TableSummaryRow } from 'antdv-next'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const GlTable = defineComponent(
  (_props: TableProps, { attrs, slots, expose }) => {
    const { exposed, setRef } = forwardRef<TableExpose>()
    expose(exposed)
    return () => h(Table, { ...attrs, ref: setRef }, slots)
  },
  { name: 'GlTable', inheritAttrs: false },
)

export default Object.assign(GlTable, {
  Column: Table.Column,
  ColumnGroup: Table.ColumnGroup,
  Summary: Table.Summary,
  SummaryRow: TableSummaryRow,
  SummaryCell: TableSummaryCell,
  SELECTION_COLUMN: Table.SELECTION_COLUMN,
  EXPAND_COLUMN: Table.EXPAND_COLUMN,
  SELECTION_ALL: Table.SELECTION_ALL,
  SELECTION_INVERT: Table.SELECTION_INVERT,
  SELECTION_NONE: Table.SELECTION_NONE,
  install: (Table as typeof Table & { install: (app: import('vue').App) => void }).install,
}) as unknown as typeof Table & {
  SummaryRow: typeof TableSummaryRow
  SummaryCell: typeof TableSummaryCell
}
</script>
