import type { Component } from 'vue'
import { describe, expect, test, vi } from 'vite-plus/test'
import { createRenderer, h, ssrContextKey } from 'vue'
import GlCheckboxGroup from '../../../src/components/checkbox-group/index.vue'
import GlCheckbox from '../../../src/components/checkbox/index.vue'
import GlInputPassword from '../../../src/components/input-password/index.vue'
import GlInputSearch from '../../../src/components/input-search/index.vue'
import GlInput from '../../../src/components/input/index.vue'
import GlRadioGroup from '../../../src/components/radio-group/index.vue'
import GlRadio from '../../../src/components/radio/index.vue'
import GlSlider from '../../../src/components/slider/index.vue'
import GlSwitch from '../../../src/components/switch/index.vue'
import GlTransfer from '../../../src/components/transfer/index.vue'
import GlUpload from '../../../src/components/upload/index.vue'

const mock = vi.hoisted(() => ({
  defaultValue: undefined as boolean | undefined,
  received: undefined as
    | { raw: Record<string, unknown>; resolved: Record<string, unknown> }
    | undefined,
  fields: {
    Checkbox: [
      'defaultChecked',
      'checked',
      'checkedValue',
      'unCheckedValue',
      'disabled',
      'autoFocus',
      'skipGroup',
      'required',
      'indeterminate',
    ],
    CheckboxGroup: ['disabled'],
    Input: [
      'readonly',
      'hidden',
      'autoFocus',
      'disabled',
      'bordered',
      'addonBefore',
      'addonAfter',
      'prefix',
      'suffix',
      'allowClear',
      'showCount',
      'changeOnComposing',
    ],
    InputPassword: [
      'visibilityToggle',
      'suffix',
      'iconVisible',
      'disabled',
      'addonBefore',
      'addonAfter',
      'bordered',
      'readonly',
      'hidden',
      'prefix',
      'allowClear',
      'autoFocus',
      'showCount',
      'changeOnComposing',
    ],
    InputSearch: [
      'enterButton',
      'searchIcon',
      'loading',
      'hidden',
      'disabled',
      'addonBefore',
      'addonAfter',
      'bordered',
      'readonly',
      'prefix',
      'suffix',
      'allowClear',
      'autoFocus',
      'showCount',
      'changeOnComposing',
    ],
    Radio: [
      'defaultChecked',
      'checked',
      'checkedValue',
      'unCheckedValue',
      'disabled',
      'autoFocus',
      'skipGroup',
      'required',
    ],
    RadioGroup: ['disabled', 'block', 'vertical'],
    Slider: [
      'reverse',
      'dots',
      'included',
      'disabled',
      'keyboard',
      'vertical',
      'autoFocus',
      'ariaRequired',
      'range',
    ],
    Switch: [
      'checked',
      'defaultChecked',
      'value',
      'defaultValue',
      'checkedValue',
      'unCheckedValue',
      'disabled',
      'loading',
      'autoFocus',
      'checkedChildren',
      'unCheckedChildren',
    ],
    Transfer: ['disabled', 'showSearch', 'showSelectAll', 'oneWay', 'pagination', 'selectionsIcon'],
    Upload: [
      'directory',
      'showUploadList',
      'multiple',
      'supportServerRender',
      'disabled',
      'withCredentials',
      'openFileDialogOnClick',
      'capture',
      'hasControlInside',
      'pastable',
    ],
  },
}))

vi.mock('antdv-next', async () => {
  const { defineComponent, getCurrentInstance, h } = await import('vue')
  return Object.fromEntries(
    Object.entries(mock.fields).map(([name, fields]) => [
      name,
      defineComponent({
        name,
        props: Object.fromEntries(
          fields.map(field => [field, { type: Boolean, default: () => mock.defaultValue }]),
        ),
        setup(props) {
          const instance = getCurrentInstance()!
          return () => {
            mock.received = { raw: { ...instance.vnode.props }, resolved: { ...props } }
            return h('div')
          }
        },
      }),
    ]),
  )
})

type TestNode = { children: TestNode[]; parent?: TestNode }

const renderer = createRenderer<TestNode, TestNode>({
  createElement: () => ({ children: [] }),
  createText: () => ({ children: [] }),
  createComment: () => ({ children: [] }),
  setText: () => {},
  setElementText: () => {},
  parentNode: node => node.parent ?? null,
  nextSibling: () => null,
  insert: (node, parent) => {
    node.parent = parent
    parent.children.push(node)
  },
  remove: node => {
    if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1)
    node.parent = undefined
  },
  patchProp: () => {},
})

describe('wrapper boolean defaults', () => {
  test.each([
    ['Checkbox', GlCheckbox],
    ['CheckboxGroup', GlCheckboxGroup],
    ['Input', GlInput],
    ['InputPassword', GlInputPassword],
    ['InputSearch', GlInputSearch],
    ['Radio', GlRadio],
    ['RadioGroup', GlRadioGroup],
    ['Slider', GlSlider],
    ['Switch', GlSwitch],
    ['Transfer', GlTransfer],
    ['Upload', GlUpload],
  ] as const)('%s forwards boolean values and preserves upstream defaults', (name, component) => {
    for (const field of mock.fields[name]) {
      for (const defaultValue of [undefined, false, true]) {
        for (const [provided, value] of [
          [false, undefined],
          [true, undefined],
          [true, false],
          [true, true],
        ] as const) {
          mock.defaultValue = defaultValue
          mock.received = undefined
          const app = renderer.createApp({
            render: () => h(component as Component, provided ? { [field]: value } : {}),
          })
          app.provide(ssrContextKey, { modules: new Set() })
          try {
            app.mount({ children: [] })
            const received = mock.received!
            const message = `${name}.${field}: provided=${provided}, value=${value}, default=${defaultValue}`
            expect(received, message).toBeDefined()
            expect(Object.hasOwn(received.raw, field), message).toBe(provided)
            expect(received.raw[field], message).toBe(value)
            expect(received.resolved[field], message).toBe(
              value === undefined ? defaultValue : value,
            )
          } finally {
            app.unmount()
          }
        }
      }
    }
  })
})
