import type {
  BasicDataNode,
  TreeProps as AntTreeProps,
  TreeSlots as AntTreeSlots,
} from 'antdv-next'
import type { DataNode } from 'antdv-next/dist/tree'
import type { TreeRef } from 'antdv-next/dist/tree/Tree'

export type TreeProps<T extends BasicDataNode = DataNode> = AntTreeProps<T>
export type TreeSlots<T extends BasicDataNode = DataNode> = AntTreeSlots<T>
export type TreeExpose = Pick<TreeRef, 'scrollTo'>
