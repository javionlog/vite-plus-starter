import type { Component } from 'vue'
import { describe, expect, test, vi } from 'vite-plus/test'
import { createRenderer, defineComponent, h, nextTick, ref, ssrContextKey } from 'vue'
import GlAffix from '../affix/index.vue'
import GlAnchor from '../anchor/index.vue'
import GlBreadcrumb from '../breadcrumb/index.vue'
import GlCol from '../col/index.vue'
import GlDivider from '../divider/index.vue'
import GlDropdown from '../dropdown/index.vue'
import GlFlex from '../flex/index.vue'
import GlLayoutContent from '../layout-content/index.vue'
import GlLayoutFooter from '../layout-footer/index.vue'
import GlLayoutHeader from '../layout-header/index.vue'
import GlMenu from '../menu/index.vue'
import GlRow from '../row/index.vue'
import GlSpaceAddon from '../space-addon/index.vue'
import GlSpaceCompact from '../space-compact/index.vue'
import GlSpace from '../space/index.vue'
import GlSplitter from '../splitter/index.vue'
import GlSteps from '../steps/index.vue'
import GlLayout from './index.vue'

vi.mock('antdv-next', async () => {
  const { defineComponent, h } = await import('vue')
  const names = [
    'Affix',
    'Anchor',
    'Breadcrumb',
    'BreadcrumbItem',
    'BreadcrumbSeparator',
    'Col',
    'Divider',
    'Dropdown',
    'Flex',
    'Layout',
    'LayoutContent',
    'LayoutFooter',
    'LayoutHeader',
    'Menu',
    'Row',
    'Space',
    'SpaceAddon',
    'SpaceCompact',
    'Splitter',
    'SplitterPanel',
    'Steps',
  ]
  return Object.fromEntries(
    names.map(name => {
      const component = defineComponent({
        name,
        inheritAttrs: false,
        setup(_props, { attrs, slots, expose }) {
          expose({ focus: () => 'focused' })
          return () =>
            h('mock-control', { label: attrs.label }, [
              slots.scoped?.(attrs.label, 42),
              slots.default?.(),
            ])
        },
      })
      return [
        name,
        Object.assign(component, {
          install: () => {},
          Item: {},
          ItemGroup: {},
          Divider: {},
          SubMenu: {},
        }),
      ]
    }),
  )
})

type TestNode = { type: string; text?: string; parent?: TestNode; children: TestNode[] }
const renderer = createRenderer<TestNode, TestNode>({
  createElement: type => ({ type, children: [] }),
  createText: text => ({ type: '#text', text, children: [] }),
  createComment: text => ({ type: '#comment', text, children: [] }),
  setText: (node, text) => (node.text = text),
  setElementText: (node, text) => {
    node.text = text
    node.children = []
  },
  parentNode: node => node.parent ?? null,
  nextSibling: node => {
    const siblings = node.parent?.children ?? []
    return siblings[siblings.indexOf(node) + 1] ?? null
  },
  insert: (node, parent, anchor) => {
    if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1)
    node.parent = parent
    const index = anchor ? parent.children.indexOf(anchor) : -1
    parent.children.splice(index < 0 ? parent.children.length : index, 0, node)
  },
  remove: node => {
    if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1)
    node.parent = undefined
  },
  patchProp: () => {},
})

function contains(node: TestNode, text: string): boolean {
  return node.text === text || node.children.some(child => contains(child, text))
}

describe('layout and navigation wrapper forwarding', () => {
  test.each([
    GlLayout,
    GlLayoutHeader,
    GlLayoutFooter,
    GlLayoutContent,
    GlRow,
    GlCol,
    GlFlex,
    GlSpace,
    GlSpaceCompact,
    GlSpaceAddon,
    GlDivider,
    GlSplitter,
    GlAffix,
    GlMenu,
    GlDropdown,
    GlBreadcrumb,
    GlSteps,
    GlAnchor,
  ] as Component[])('forwards dynamic slots and exposed methods', async component => {
    const active = ref(false)
    const label = ref('initial')
    const control = ref<{ focus: () => string }>()
    const slot = vi.fn((value: string, count: number) => h('span', `${value}-${count}`))
    const parent = defineComponent({
      setup: () => () =>
        h(
          component,
          { label: label.value, ref: control },
          active.value ? { scoped: slot } : { default: () => 'default-slot' },
        ),
    })
    const root: TestNode = { type: 'root', children: [] }
    const app = renderer.createApp(parent)
    app.provide(ssrContextKey, { modules: new Set() })
    try {
      app.mount(root)
      expect(control.value?.focus()).toBe('focused')
      expect(contains(root, 'default-slot')).toBe(true)
      active.value = true
      await nextTick()
      expect(slot).toHaveBeenCalledWith('initial', 42)
      expect(contains(root, 'initial-42')).toBe(true)
      label.value = 'updated'
      await nextTick()
      expect(contains(root, 'updated-42')).toBe(true)
      active.value = false
      await nextTick()
      expect(contains(root, 'updated-42')).toBe(false)
      expect(contains(root, 'default-slot')).toBe(true)
    } finally {
      app.unmount()
    }
  })
})
