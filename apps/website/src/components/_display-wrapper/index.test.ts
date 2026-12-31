import { CardGrid, CollapsePanel, DescriptionsItem, TimelineItem } from 'antdv-next'
import { describe, expect, test } from 'vite-plus/test'
import { createRenderer, createSSRApp, defineComponent, h, nextTick, ref, ssrContextKey } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlCardGrid from '../card-grid/index.vue'
import GlCard from '../card/index.vue'
import GlCollapsePanel from '../collapse-panel/index.vue'
import GlCollapse from '../collapse/index.vue'
import GlDescriptionsItem from '../descriptions-item/index.vue'
import GlDescriptions from '../descriptions/index.vue'
import GlTimelineItem from '../timeline-item/index.vue'
import GlTimeline from '../timeline/index.vue'
import { wrapDisplayComponent } from './index'

type Node = { type: string; text?: string; parent?: Node; children: Node[] }

const renderer = createRenderer<Node, Node>({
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
  },
  patchProp: () => {},
})

describe('display wrappers', () => {
  test('preserves marked declaration component identity', () => {
    expect(GlCardGrid).toBe(CardGrid)
    expect(GlCollapsePanel).toBe(CollapsePanel)
    expect(GlDescriptionsItem).toBe(DescriptionsItem)
    expect(GlTimelineItem).toBe(TimelineItem)
  })

  test('detects card grids in real SSR composition', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h('div', [
            h(GlCard, { id: 'grid-card' }, () => [
              h(GlCardGrid, { hoverable: false }, () => 'Grid content'),
            ]),
            h(GlCard, { id: 'plain-card' }, () => 'Plain content'),
          ]),
      }),
    )
    const gridCard = html.match(/<div\b[^>]*\bid="grid-card"[^>]*>/)?.[0]
    const plainCard = html.match(/<div\b[^>]*\bid="plain-card"[^>]*>/)?.[0]
    expect(gridCard).toMatch(/\bant-card-contain-grid\b/)
    expect(plainCard).toBeDefined()
    expect(plainCard).not.toMatch(/\bant-card-contain-grid\b/)
    expect(html).toContain('ant-card-grid')
    expect(html).toContain('Grid content')
  })

  test('renders declaration items through their real parent components', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h('div', [
            h(GlCollapse, { activeKey: ['panel'] }, () =>
              h(GlCollapsePanel, { key: 'panel', header: 'Panel heading' }, () => 'Panel content'),
            ),
            h(GlDescriptions, {}, () =>
              h(GlDescriptionsItem, { label: 'Description label' }, () => 'Description content'),
            ),
            h(GlTimeline, {}, () => h(GlTimelineItem, {}, () => 'Timeline content')),
            h(GlCard, {}, () => 'Card content'),
          ]),
      }),
    )
    expect(html).toContain('Panel heading')
    expect(html).toContain('Panel content')
    expect(html).toContain('Description label')
    expect(html).toContain('Description content')
    expect(html).toContain('Timeline content')
    expect(html).toContain('Card content')
  })

  test('forwards props, events, dynamic scoped slots, refs and statics', async () => {
    const calls: string[] = []
    const child = defineComponent({
      props: { active: { type: Boolean, default: true }, value: String },
      emits: ['change'],
      setup(props, { slots, emit, expose }) {
        expose({ focus: () => props.value })
        return () => {
          emit('change', props.active)
          return h('div', slots.detail?.(props.value, 42))
        }
      },
    })
    const upstream = Object.assign(child, { Grid: child, install: () => {} })
    const Wrapper = wrapDisplayComponent(upstream, 'GlTest')
    expect(Wrapper.Grid).toBe(child)
    expect(Wrapper.install).toBe(upstream.install)

    const slotVisible = ref(false)
    const value = ref('first')
    const control = ref<{ focus: () => string }>()
    const app = renderer.createApp({
      setup() {
        return () =>
          h(
            Wrapper,
            {
              value: value.value,
              ref: control,
              onChange: (active: boolean) => calls.push(String(active)),
            },
            slotVisible.value
              ? { detail: (text: string, count: number) => h('span', `${text}-${count}`) }
              : {},
          )
      },
    })
    app.provide(ssrContextKey, { modules: new Set() })
    const root: Node = { type: 'root', children: [] }
    try {
      app.mount(root)
      expect(calls).toEqual(['true'])
      expect(control.value?.focus()).toBe('first')
      slotVisible.value = true
      value.value = 'next'
      await nextTick()
      expect(root.children[0]?.children[0]?.text).toBe('next-42')
      expect(control.value?.focus()).toBe('next')
      slotVisible.value = false
      await nextTick()
      expect(root.children[0]?.children).toEqual([])
    } finally {
      app.unmount()
    }
  })
})
