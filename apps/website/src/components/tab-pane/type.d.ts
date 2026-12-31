import type { TabPane, TabPaneProps as AntTabPaneProps } from 'antdv-next'

export type TabPaneProps = AntTabPaneProps
export type TabPaneSlots = InstanceType<typeof TabPane>['$slots']
export type TabPaneExpose = InstanceType<typeof TabPane>
