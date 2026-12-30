import { describe, expect, test, vi } from 'vite-plus/test'
import * as vue from 'vue'
import { createRenderer, createSSRApp, defineComponent, h, nextTick, ref, ssrContextKey } from 'vue'
import { compileTemplate, parse } from 'vue/compiler-sfc'
import { renderToString } from 'vue/server-renderer'
import GlGridItem from '../../../src/components/grid-item/index.vue'
import gridItemSource from '../../../src/components/grid-item/index.vue?raw'
import GlGrid from '../../../src/components/grid/index.vue'
import gridSource from '../../../src/components/grid/index.vue?raw'
import { createGridLayout } from '../../../src/components/grid/layout'

vi.mock('@/composables', async () => {
  const { ref } = await import('vue')
  return { useScreen: () => ({ breakpoint: ref('lg') }) }
})

type TestNode = {
  type: string
  text?: string
  parent?: TestNode
  children: TestNode[]
  props: Record<string, any>
}

const node = (type: string, text?: string): TestNode => ({ type, text, children: [], props: {} })
const renderer = createRenderer<TestNode, TestNode>({
  createElement: type => node(type),
  createText: text => node('#text', text),
  createComment: text => node('#comment', text),
  setText: (target, text) => (target.text = text),
  setElementText: (target, text) => {
    target.text = text
    target.children = []
  },
  parentNode: target => target.parent ?? null,
  nextSibling: target => {
    const siblings = target.parent?.children ?? []
    return siblings[siblings.indexOf(target) + 1] ?? null
  },
  insert: (target, parent, anchor) => {
    if (target.parent) target.parent.children.splice(target.parent.children.indexOf(target), 1)
    target.parent = parent
    const index = anchor ? parent.children.indexOf(anchor) : -1
    parent.children.splice(index < 0 ? parent.children.length : index, 0, target)
  },
  remove: target => {
    if (target.parent) target.parent.children.splice(target.parent.children.indexOf(target), 1)
    target.parent = undefined
  },
  patchProp: (target, key, _previous, next) => {
    target.props[key] = next
  },
})

function descendants(root: TestNode): TestNode[] {
  return [root, ...root.children.flatMap(descendants)]
}

describe('GlGrid', () => {
  test('clamps explicit spans in CSS and collapse calculations', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(
            GlGrid,
            { columns: 2 },
            {
              default: ({ getItemProps }: any) =>
                [{ gridColumn: 'span 9' }, {}].map(item =>
                  h(GlGridItem, { ...getItemProps(item), ...item }),
                ),
            },
          ),
      }),
    )
    expect(html).toContain('grid-column:span 2')
    expect(html).not.toContain('grid-column:span 9')
    expect(html.match(/display:none/g)).toHaveLength(1)

    const layout = createGridLayout(2, 1)
    expect(layout({ gridColumn: 'span 9' }).hidden).toBe(false)
    expect(layout({}).hidden).toBe(true)
  })

  test('preserves unsupported placements and standalone item styles', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h('div', [
            h(
              GlGrid,
              { columns: 2 },
              {
                default: () => h(GlGridItem, { gridColumn: '2 / 4' }),
              },
            ),
            h(GlGridItem, { gridColumn: 'span 9' }),
          ]),
      }),
    )
    expect(html).toContain('grid-column:2 / 4')
    expect(html).toContain('grid-column:span 9')
  })

  test('calculates a fresh complete layout when an independent slot child updates', async () => {
    // Vite's test transform provides SSR templates; compile client renders for this test.
    for (const [component, source] of [
      [GlGrid, gridSource],
      [GlGridItem, gridItemSource],
    ] as const) {
      const setup = (component as any).setup
      ;(component as any).setup = (props: any, context: any) => {
        const bindings = setup(props, context)
        const result = compileTemplate({
          source: parse(source).descriptor.template!.content,
          filename: 'grid-client.vue',
          id: 'grid-client',
          compilerOptions: {
            mode: 'function',
            bindingMetadata: Object.fromEntries(
              Object.keys(bindings).map(key => [key, 'setup-maybe-ref' as const]),
            ) as NonNullable<
              Parameters<typeof compileTemplate>[0]['compilerOptions']
            >['bindingMetadata'],
          },
        })
        // oxlint-disable-next-line typescript/no-implied-eval
        ;(component as any).render = new Function('Vue', result.code)(vue)
        return bindings
      }
    }

    const items = ref([
      { column: { span: 2 }, gridColumn: 'span 9' },
      { column: { span: 2 }, gridColumn: undefined },
      { column: { span: 1 }, gridColumn: undefined },
    ])
    const columns = ref(3)
    const child = defineComponent({
      props: ['getItemsProps'],
      setup(props) {
        return () => {
          const placements = props.getItemsProps(items.value)
          return items.value.map((item, index) =>
            h(GlGridItem, { ...placements[index], ...item, key: index }),
          )
        }
      },
    })
    const root = node('root')
    const app = renderer.createApp({
      render: () =>
        h(
          GlGrid,
          { columns: columns.value },
          {
            default: ({ getItemsProps }: any) => h(child, { getItemsProps }),
          },
        ),
    })
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    const visibility = () =>
      descendants(root)
        .filter(item => String(item.props.class).includes('gl-grid-item'))
        .map(item => item.props.style?.display)
    try {
      expect(visibility()).toEqual([undefined, 'none', 'none'])
      items.value = [
        { column: { span: 1 }, gridColumn: undefined },
        { column: { span: 1 }, gridColumn: undefined },
      ]
      await nextTick()
      expect(visibility()).toEqual([undefined, undefined])
      items.value = [
        { column: { span: 2 }, gridColumn: 'span 9' },
        { column: { span: 2 }, gridColumn: undefined },
      ]
      await nextTick()
      expect(visibility()).toEqual([undefined, 'none'])
      columns.value = 4
      await nextTick()
      expect(visibility()).toEqual([undefined, 'none'])
      const gridItems = descendants(root).filter(item =>
        String(item.props.class).includes('gl-grid-item'),
      )
      expect(gridItems[0]?.props.style.gridColumn).toBe('span 4')
      items.value[0]!.gridColumn = undefined
      await nextTick()
      expect(visibility()).toEqual([undefined, undefined])
    } finally {
      app.unmount()
    }
  })
})
