import type { Component } from 'vue'
import { defineComponent, h } from 'vue'
import { forwardRef } from '@/utils'

const staticMembers = [
  'install',
  'Grid',
  'Meta',
  'Panel',
  'Item',
  'DirectoryTree',
  'TreeNode',
  'useTree',
  'Timer',
  'PreviewGroup',
  'Group',
  'Ribbon',
  'Text',
  'Title',
  'Paragraph',
  'Link',
  'CheckableTag',
]

export function wrapDisplayComponent<T extends Component>(component: T, name: string): T {
  const wrapper = defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { attrs, slots, expose }) {
      const { exposed, setRef } = forwardRef<object>()
      expose(exposed)
      return () => h(component, { ...attrs, ref: setRef }, slots)
    },
  })

  for (const key of staticMembers) {
    if (key in component) Reflect.set(wrapper, key, Reflect.get(component, key))
  }
  return wrapper as unknown as T
}
