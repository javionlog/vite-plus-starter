import {
  Empty,
  Modal,
  Result,
  Skeleton,
  Spin,
  Table,
  TableColumn,
  TableColumnGroup,
  TableSummary,
  TableSummaryCell,
  TableSummaryRow,
  Tooltip,
} from 'antdv-next'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlEmpty from '../empty/index.vue'
import GlModal from '../modal/index.vue'
import GlPopover from '../popover/index.vue'
import GlResult from '../result/index.vue'
import GlSkeleton from '../skeleton/index.vue'
import GlSpin from '../spin/index.vue'
import GlColumnGroup from '../table-column-group/index.vue'
import GlColumn from '../table-column/index.vue'
import GlSummaryCell from '../table-summary-cell/index.vue'
import GlSummaryRow from '../table-summary-row/index.vue'
import GlSummary from '../table-summary/index.vue'
import GlTooltip from '../tooltip/index.vue'
import GlTable from './index.vue'

describe('table and feedback wrappers', () => {
  test('preserves upstream declarative component identity and statics', () => {
    expect(GlColumn).toBe(TableColumn)
    expect(GlColumnGroup).toBe(TableColumnGroup)
    expect(GlSummary).toBe(TableSummary)
    expect(GlSummaryRow).toBe(TableSummaryRow)
    expect(GlSummaryCell).toBe(TableSummaryCell)
    expect(GlTable.SELECTION_COLUMN).toBe(Table.SELECTION_COLUMN)
    expect(GlTable.Summary).toBe(TableSummary)
    expect(GlTable.SummaryCell).toBe(TableSummaryCell)
    expect(GlModal.confirm).toBe(Modal.confirm)
    expect(GlModal.useModal).toBe(Modal.useModal)
    expect(GlSpin.setDefaultIndicator).toBe(Spin.setDefaultIndicator)
    expect(GlEmpty.PRESENTED_IMAGE_SIMPLE).toBe(Empty.PRESENTED_IMAGE_SIMPLE)
    expect(GlResult.PRESENTED_IMAGE_404).toBe(Result.PRESENTED_IMAGE_404)
    expect(GlSkeleton.Avatar).toBe(Skeleton.Avatar)
    expect(GlTooltip.UniqueProvider).toBe(Tooltip.UniqueProvider)
  })

  test('renders declarative columns and fixed summary in a scrolling table', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(
            GlTable,
            {
              dataSource: [{ key: '1', name: 'Alice' }],
              pagination: false,
              scroll: { y: 100 },
            },
            {
              default: () => [
                h(
                  GlColumnGroup,
                  { title: () => 'Group', children: [] },
                  {
                    default: () => [h(GlColumn, { title: () => 'Name', dataIndex: 'name' })],
                  },
                ),
              ],
              summary: () =>
                h(
                  GlSummary,
                  { fixed: true },
                  {
                    default: () =>
                      h(
                        GlSummaryRow,
                        {},
                        {
                          default: () => h(GlSummaryCell, { index: 0 }, { default: () => 'Total' }),
                        },
                      ),
                  },
                ),
            },
          ),
      }),
    )
    expect(html).toContain('Alice')
    expect(html).toContain('Total')
    expect(html).toContain('ant-table-summary')
  })

  test('preserves internal popup panel', () => {
    expect(GlPopover._InternalPanelDoNotUseOrYouWillBeFired).toBeDefined()
  })
})
