import type {
  BasicDataNode,
  DirectoryTreeProps as AntDirectoryTreeProps,
  DirectoryTreeSlots as AntDirectoryTreeSlots,
} from 'antdv-next'
import type { DataNode } from 'antdv-next/dist/tree'
import type { TreeRef } from 'antdv-next/dist/tree/Tree'

export type DirectoryTreeProps<T extends BasicDataNode = DataNode> = AntDirectoryTreeProps<T>
export type DirectoryTreeSlots<T extends BasicDataNode = DataNode> = AntDirectoryTreeSlots<T>
export type DirectoryTreeExpose = Pick<TreeRef, 'scrollTo'>
