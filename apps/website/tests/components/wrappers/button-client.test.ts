/// <reference types="vite/client" />

import { describe, expect, test, vi } from 'vite-plus/test'
import { createRenderer, defineComponent, h, nextTick, ref, ssrContextKey } from 'vue'

vi.mock('antdv-next', async () => {
  const { defineComponent, h } = await import('vue')
  const names = [
    'AutoComplete',
    'Button',
    'Cascader',
    'CascaderPanel',
    'Checkbox',
    'CheckboxGroup',
    'ColorPicker',
    'DateMonthPicker',
    'DatePicker',
    'DateQuarterPicker',
    'DateRangePicker',
    'DateWeekPicker',
    'DateYearPicker',
    'Input',
    'InputNumber',
    'InputOTP',
    'InputPassword',
    'InputSearch',
    'Mentions',
    'Radio',
    'RadioGroup',
    'Rate',
    'Segmented',
    'Select',
    'Slider',
    'Switch',
    'Tabs',
    'TextArea',
    'TimePicker',
    'TimeRangePicker',
    'Transfer',
    'TreeSelect',
    'Upload',
    'UploadDragger',
  ]
  return Object.fromEntries(
    names.map(name => [
      name,
      defineComponent({
        name,
        inheritAttrs: false,
        setup(_props, { attrs, slots, expose }) {
          expose({ focus: () => 'focused' })
          return () => h(`mock-${name}`, {}, [slots.icon?.(attrs.label, 42), slots.default?.()])
        },
      }),
    ]),
  )
})

type TestNode = {
  type: string
  text?: string
  parent?: TestNode
  children: TestNode[]
}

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

function contains(node: TestNode, type: string): boolean {
  return node.type === type || node.children.some(child => contains(child, type))
}

function containsText(node: TestNode, text: string): boolean {
  return node.text === text || node.children.some(child => containsText(child, text))
}

const wrappers = import.meta.glob<{ default: ReturnType<typeof defineComponent> }>(
  '../../../src/components/*/index.vue',
)

describe('component client slots', () => {
  test.each([
    ['auto-complete', 'AutoComplete'],
    ['button', 'Button'],
    ['cascader', 'Cascader'],
    ['cascader-panel', 'CascaderPanel'],
    ['checkbox', 'Checkbox'],
    ['checkbox-group', 'CheckboxGroup'],
    ['color-picker', 'ColorPicker'],
    ['date-month-picker', 'DateMonthPicker'],
    ['date-picker', 'DatePicker'],
    ['date-quarter-picker', 'DateQuarterPicker'],
    ['date-range-picker', 'DateRangePicker'],
    ['date-week-picker', 'DateWeekPicker'],
    ['date-year-picker', 'DateYearPicker'],
    ['input', 'Input'],
    ['input-number', 'InputNumber'],
    ['input-otp', 'InputOTP'],
    ['input-password', 'InputPassword'],
    ['input-search', 'InputSearch'],
    ['mentions', 'Mentions'],
    ['radio', 'Radio'],
    ['radio-group', 'RadioGroup'],
    ['rate', 'Rate'],
    ['segmented', 'Segmented'],
    ['select', 'Select'],
    ['slider', 'Slider'],
    ['switch', 'Switch'],
    ['tabs', 'Tabs'],
    ['text-area', 'TextArea'],
    ['time-picker', 'TimePicker'],
    ['time-range-picker', 'TimeRangePicker'],
    ['transfer', 'Transfer'],
    ['tree-select', 'TreeSelect'],
    ['upload', 'Upload'],
    ['upload-dragger', 'UploadDragger'],
  ])('%s forwards dynamically added, replaced and removed slots', async (name, upstream) => {
    const { default: Wrapper } = await wrappers[`../../../src/components/${name}/index.vue`]!()
    const state = ref(0)
    const label = ref('scoped')
    const control = ref<{ focus: () => string }>()
    const icon = vi.fn((value: string, count: number) => h('i', `${value}-${count}`))
    const replacement = vi.fn((value: string, count: number) => h('b', `${value}-${count}`))
    const Parent = defineComponent({
      setup() {
        return () =>
          h(
            Wrapper,
            { label: label.value, ref: control },
            state.value === 1
              ? { icon }
              : state.value === 2
                ? { icon: replacement }
                : { default: () => 'Search' },
          )
      },
    })
    const root: TestNode = { type: 'root', children: [] }
    const app = renderer.createApp(Parent)
    // Vite's SSR-transformed SFCs register their module in the SSR context, including Tabs.
    app.provide(ssrContextKey, { modules: new Set() })
    try {
      app.mount(root)
      expect(contains(root, `mock-${upstream}`)).toBe(true)
      expect(control.value?.focus()).toBe('focused')
      expect(contains(root, 'i')).toBe(false)
      expect(containsText(root, 'Search')).toBe(true)
      state.value = 1
      await nextTick()
      expect(contains(root, 'i')).toBe(true)
      expect(containsText(root, 'scoped-42')).toBe(true)
      expect(containsText(root, 'Search')).toBe(false)
      expect(icon).toHaveBeenCalledWith('scoped', 42)
      label.value = 'updated'
      await nextTick()
      expect(containsText(root, 'updated-42')).toBe(true)
      expect(icon).toHaveBeenCalledWith('updated', 42)
      state.value = 2
      await nextTick()
      expect(contains(root, 'i')).toBe(false)
      expect(contains(root, 'b')).toBe(true)
      expect(containsText(root, 'updated-42')).toBe(true)
      expect(replacement).toHaveBeenCalledWith('updated', 42)
      state.value = 0
      await nextTick()
      expect(contains(root, 'b')).toBe(false)
      expect(containsText(root, 'Search')).toBe(true)
    } finally {
      app.unmount()
    }
  })
})
