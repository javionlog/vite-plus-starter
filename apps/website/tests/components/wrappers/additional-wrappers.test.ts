import type { Component, Plugin } from 'vue'
import {
  AutoCompleteOption,
  Calendar,
  MentionsOption,
  SelectOptGroup,
  SelectOption,
  TabPane,
  Tour,
} from 'antdv-next'
import { describe, expect, test, vi } from 'vite-plus/test'
import { createApp, createRenderer, defineComponent, h, nextTick, ref, ssrContextKey } from 'vue'
import GlAutoCompleteOption from '../../../src/components/auto-complete-option/index.vue'
import GlBackTop from '../../../src/components/back-top/index.vue'
import GlBorderBeam from '../../../src/components/border-beam/index.vue'
import GlCalendar from '../../../src/components/calendar/index.vue'
import GlCarousel from '../../../src/components/carousel/index.vue'
import GlFloatButtonGroup from '../../../src/components/float-button-group/index.vue'
import GlFloatButton from '../../../src/components/float-button/index.vue'
import GlInputGroup from '../../../src/components/input-group/index.vue'
import GlListy from '../../../src/components/listy/index.vue'
import GlMasonry from '../../../src/components/masonry/index.vue'
import GlMentionsOption from '../../../src/components/mentions-option/index.vue'
import GlQRCode from '../../../src/components/qr-code/index.vue'
import GlRadioButton from '../../../src/components/radio-button/index.vue'
import GlSelectOptGroup from '../../../src/components/select-opt-group/index.vue'
import GlSelectOption from '../../../src/components/select-option/index.vue'
import GlTabPane from '../../../src/components/tab-pane/index.vue'
import GlTour from '../../../src/components/tour/index.vue'
import GlWatermark from '../../../src/components/watermark/index.vue'

vi.mock('antdv-next', async () => {
  const { defineComponent, h } = await import('vue')
  const names = [
    'BackTop',
    'BorderBeam',
    'Calendar',
    'Carousel',
    'FloatButton',
    'FloatButtonGroup',
    'InputGroup',
    'Listy',
    'Masonry',
    'QRCode',
    'RadioButton',
    'Tour',
    'Watermark',
  ]
  const components = Object.fromEntries(
    names.map(name => [
      name,
      defineComponent({
        name,
        inheritAttrs: false,
        setup(_props, { attrs, slots, expose }) {
          expose({ focus: () => attrs.label })
          return () => h(`mock-${name}`, { ...attrs }, slots.test?.(attrs.label, 42))
        },
      }),
    ]),
  )
  Object.assign(components.Calendar!, { generateCalendar: () => 'generated' })
  Object.assign(components.Tour!, { _InternalPanelDoNotUseOrYouWillBeFired: 'tour-panel' })
  Object.assign(components.FloatButton!, { _InternalPanelDoNotUseOrYouWillBeFired: 'float-panel' })
  for (const name of [
    'AutoCompleteOption',
    'MentionsOption',
    'SelectOption',
    'SelectOptGroup',
    'TabPane',
  ]) {
    components[name] = defineComponent({ name })
  }
  return components
})

type TestNode = {
  type: string
  text?: string
  props?: Record<string, unknown>
  parent?: TestNode
  children: TestNode[]
}
const renderer = createRenderer<TestNode, TestNode>({
  createElement: type => ({ type, children: [] }),
  createText: text => ({ type: '#text', text, children: [] }),
  createComment: text => ({ type: '#comment', text, children: [] }),
  setText: (node, text) => {
    node.text = text
  },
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
  patchProp: (node, key, _previous, value) => {
    ;(node.props ??= {})[key] = value
  },
})

const wrappers: [string, Component][] = [
  ['BackTop', GlBackTop],
  ['BorderBeam', GlBorderBeam],
  ['Calendar', GlCalendar],
  ['Carousel', GlCarousel],
  ['FloatButton', GlFloatButton],
  ['FloatButtonGroup', GlFloatButtonGroup],
  ['InputGroup', GlInputGroup],
  ['Listy', GlListy],
  ['Masonry', GlMasonry],
  ['QRCode', GlQRCode],
  ['RadioButton', GlRadioButton],
  ['Tour', GlTour],
  ['Watermark', GlWatermark],
]

describe('additional component wrappers', () => {
  test.each(wrappers)(
    '%s forwards attrs, listeners, dynamic slots and refs',
    async (name, component) => {
      const show = ref(false)
      const label = ref('first')
      const control = ref<{ focus: () => string }>()
      const listener = vi.fn()
      const slot = vi.fn((value: string, count: number) => h('span', `${value}-${count}`))
      const app = renderer.createApp(
        defineComponent({
          setup: () => () =>
            h(
              component,
              { label: label.value, onChange: listener, ref: control },
              show.value ? { test: slot } : {},
            ),
        }),
      )
      app.provide(ssrContextKey, { modules: new Set() })
      const root: TestNode = { type: 'root', children: [] }
      app.mount(root)
      const node = root.children[0]!
      expect(node.type).toBe(`mock-${name}`)
      expect(node.props?.label).toBe('first')
      expect(node.props?.onChange).toBe(listener)
      expect(control.value?.focus()).toBe('first')
      show.value = true
      label.value = 'second'
      await nextTick()
      expect(node.props?.label).toBe('second')
      expect(node.children[0]?.text).toBe('second-42')
      expect(slot).toHaveBeenCalledWith('second', 42)
      expect(control.value?.focus()).toBe('second')
      app.unmount()
    },
  )

  test('preserves declarative component identity', () => {
    expect(GlAutoCompleteOption).toBe(AutoCompleteOption)
    expect(GlMentionsOption).toBe(MentionsOption)
    expect(GlSelectOption).toBe(SelectOption)
    expect(GlSelectOptGroup).toBe(SelectOptGroup)
    expect(GlTabPane).toBe(TabPane)
  })

  test('preserves static members and registers wrappers', () => {
    expect(GlCalendar.generateCalendar).toBe(Calendar.generateCalendar)
    expect(GlTour._InternalPanelDoNotUseOrYouWillBeFired).toBe(
      Reflect.get(Tour, '_InternalPanelDoNotUseOrYouWillBeFired'),
    )
    expect(GlFloatButton.Group).toBe(GlFloatButtonGroup)
    expect(GlFloatButton.BackTop).toBe(GlBackTop)
    const app = createApp({})
    app.use(GlFloatButton as unknown as Plugin)
    app.use(GlCalendar as unknown as Plugin)
    expect(app.component('GlFloatButton')).toBe(GlFloatButton)
    expect(app.component('GlFloatButtonGroup')).toBe(GlFloatButtonGroup)
    expect(app.component('GlBackTop')).toBe(GlBackTop)
    expect(app.component('GlCalendar')).toBe(GlCalendar)
  })
})
