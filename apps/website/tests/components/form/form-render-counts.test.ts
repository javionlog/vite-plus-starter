import * as antdv from 'antdv-next'
import { describe, expect, test, vi } from 'vite-plus/test'
import * as vue from 'vue'
import { createRenderer, defineComponent, h, nextTick, reactive, ssrContextKey } from 'vue'
import { compileTemplate, parse } from 'vue/compiler-sfc'
import GlForm from '../../../src/components/form/index.vue'
import formSource from '../../../src/components/form/index.vue?raw'
import GlGridItem from '../../../src/components/grid-item/index.vue'
import gridItemSource from '../../../src/components/grid-item/index.vue?raw'
import GlGrid from '../../../src/components/grid/index.vue'
import gridSource from '../../../src/components/grid/index.vue?raw'
import GlInput from '../../../src/components/input/index.vue'

const counts = vi.hoisted(() => new Map<string, number>())

vi.mock('@/composables', async () => {
  const { ref } = await import('vue')
  return { useScreen: () => ({ breakpoint: ref('lg') }) }
})

vi.mock('antdv-next', async importOriginal => {
  const original = await importOriginal<typeof import('antdv-next')>()
  const { defineComponent, h, inject, provide } = await import('vue')
  return {
    ...original,
    Form: defineComponent({
      setup:
        (_, { slots }) =>
        () =>
          h('form', slots.default?.()),
    }),
    FormItem: defineComponent({
      props: ['name'],
      setup(props, { slots }) {
        provide('field', props.name)
        return () => h('form-item', slots.default?.())
      },
    }),
    Input: defineComponent({
      props: ['value'],
      emits: ['update:value'],
      setup(props, { emit }) {
        const field = inject<string>('field')!
        return () => {
          counts.set(field, (counts.get(field) ?? 0) + 1)
          return h('input', {
            field,
            value: props.value,
            edit: (value: string) => emit('update:value', value),
          })
        }
      },
    }),
  }
})

// Vite's test transform provides SSR templates; compile these templates for client updates.
for (const [component, source] of [
  [GlForm, formSource],
  [GlGrid, gridSource],
  [GlGridItem, gridItemSource],
] as const) {
  const setup = (component as any).setup
  ;(component as any).setup = (props: any, context: any) => {
    const bindings = setup(props, context)
    const result = compileTemplate({
      source: parse(source).descriptor.template!.content,
      filename: 'render-counts.vue',
      id: 'render-counts',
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

function inputs(root: TestNode): TestNode[] {
  return [...(root.type === 'input' ? [root] : []), ...root.children.flatMap(inputs)]
}

describe('GlForm render counts', () => {
  test('compares string, configuration and render controls during updates', async () => {
    counts.clear()
    const model = reactive({ string: 'one', config: 'two', render: 'three', unrelated: 0 })
    const render = vi.fn(() => h(GlInput))
    const items = [
      { name: 'string', component: 'input' },
      { name: 'config', component: { is: 'input' } },
      { name: 'render', component: render },
    ]
    const root = node('root')
    const app = renderer.createApp(
      defineComponent({ render: () => h(GlForm, { model, items } as any) }),
    )
    app.component('GlGrid', GlGrid)
    app.component('GlGridItem', GlGridItem)
    app.component('AForm', antdv.Form)
    app.component('AFormItem', antdv.FormItem)
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    try {
      const snapshot = () => ['string', 'config', 'render'].map(field => counts.get(field) ?? 0)
      expect(snapshot()).toEqual([1, 1, 1])
      expect(render).toHaveBeenCalledTimes(1)
      const countsByUpdate: number[][] = []
      const fields = ['string', 'config', 'render'] as const
      for (const [index, field] of fields.entries()) {
        const before = snapshot()
        inputs(root)
          .find(input => input.props.field === field)!
          .props.edit(`${field} edited`)
        await nextTick()
        expect(model[field]).toBe(`${field} edited`)
        expect(inputs(root).find(input => input.props.field === field)!.props.value).toBe(
          `${field} edited`,
        )
        const after = snapshot()
        countsByUpdate.push(after.map((count, index) => count - before[index]!))
        expect(after[index]).toBeGreaterThan(before[index]!)
      }
      expect(countsByUpdate.map((counts, index) => counts[index])).toEqual([1, 1, 1])
      expect(render).toHaveBeenCalledTimes(2)
      const beforeUnrelated = snapshot()
      model.unrelated++
      await nextTick()
      expect(snapshot()).toEqual(beforeUnrelated)
    } finally {
      app.unmount()
    }
  })
})
