import type { FormInstance } from 'antdv-next'
import * as antdv from 'antdv-next'
import { afterAll, describe, expect, test, vi } from 'vite-plus/test'
import * as vue from 'vue'
import { createRenderer, defineComponent, h, nextTick, reactive, ref, ssrContextKey } from 'vue'
import { compileTemplate, parse } from 'vue/compiler-sfc'
import GlForm from '../src/components/form/index.vue'
import formSource from '../src/components/form/index.vue?raw'
import GlGridItem from '../src/components/grid-item/index.vue'
import gridItemSource from '../src/components/grid-item/index.vue?raw'
import GlGrid from '../src/components/grid/index.vue'
import gridSource from '../src/components/grid/index.vue?raw'

vi.mock('antdv-next', async importOriginal => {
  const original = await importOriginal<typeof import('antdv-next')>()
  const { defineComponent, h } = await import('vue')
  return {
    ...original,
    Input: defineComponent({
      inheritAttrs: false,
      props: ['value'],
      emits: ['update:value'],
      setup(props, { attrs, emit }) {
        return () =>
          h('input', {
            ...attrs,
            value: props.value,
            edit: (value: string) => emit('update:value', value),
          })
      },
    }),
  }
})

// The test runner loads SSR templates, so compile the actual templates for mounting.
for (const [component, source] of [
  [GlForm, formSource],
  [GlGrid, gridSource],
  [GlGridItem, gridItemSource],
] as const) {
  const setup = (component as any).setup
  ;(component as any).setup = (props: any, context: any) => {
    const bindings = setup(props, context)
    const bindingMetadata = Object.fromEntries(
      Object.keys(bindings).map(key => [key, 'setup-maybe-ref' as const]),
    )
    const result = compileTemplate({
      source: parse(source).descriptor.template!.content,
      filename: 'upstream-client-test.vue',
      id: 'upstream-client-test',
      compilerOptions: {
        mode: 'function',
        bindingMetadata: bindingMetadata as NonNullable<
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

function descendants(root: TestNode, type: string): TestNode[] {
  return [
    ...(root.type === type ? [root] : []),
    ...root.children.flatMap(child => descendants(child, type)),
  ]
}

vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    disconnect() {}
  },
)
afterAll(() => vi.unstubAllGlobals())

describe('GlForm with upstream Form and FormItem', () => {
  test('retains registered field state across reorder, insertion and removal', async () => {
    const model = reactive({
      first: 'original first',
      second: 'original second',
      third: 'original third',
    })
    const field = (name: 'first' | 'second' | 'third') => ({
      name,
      preserve: true,
      noStyle: true,
      rules: [{ required: true, message: `${name} required` }],
      component: { is: 'input', props: { 'data-field': name } },
    })
    const first = field('first')
    const second = field('second')
    const third = field('third')
    const items = ref([first, second])
    const form = ref<FormInstance>()
    const root = node('root')
    const app = renderer.createApp(
      defineComponent({
        render: () => h(GlForm, { ref: form, model, items: items.value } as any),
      }),
    )
    app.component('GlGrid', GlGrid)
    app.component('GlGridItem', GlGridItem)
    app.component('AForm', antdv.Form)
    app.component('AFormItem', antdv.FormItem)
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    const input = (name: string) => {
      const found = descendants(root, 'input').find(item => item.props['data-field'] === name)
      expect(found, `input ${name}`).toBeDefined()
      return found!
    }
    const names = () => descendants(root, 'input').map(item => item.props['data-field'])

    try {
      const api = form.value!
      const initialFirst = input('first')
      const initialSecond = input('second')
      input('first').props.edit('')
      input('second').props.edit('edited second')
      await nextTick()
      await expect(api.validateFields()).rejects.toMatchObject({
        errorFields: [{ name: ['first'], errors: ['first required'] }],
      })
      expect(api.getFieldError('first')).toEqual(['first required'])
      expect(api.isFieldTouched('first')).toBe(true)
      expect(api.isFieldTouched('second')).toBe(true)

      items.value = [third, second, first]
      await nextTick()
      expect(names()).toEqual(['third', 'second', 'first'])
      expect(input('first')).toBe(initialFirst)
      expect(input('second')).toBe(initialSecond)
      expect(api.getFieldError('first')).toEqual(['first required'])
      expect(api.isFieldTouched('first')).toBe(true)
      expect(api.getFieldsValue()).toEqual({
        first: '',
        second: 'edited second',
        third: 'original third',
      })

      input('third').props.edit('edited third')
      await nextTick()
      items.value = [third, first]
      await nextTick()
      await Promise.resolve()
      expect(names()).toEqual(['third', 'first'])
      expect(model.second).toBe('edited second')
      expect(api.getFieldsValue()).toEqual({ first: '', third: 'edited third' })
      expect(api.getFieldsValue(true).second).toBe('edited second')
      expect(api.getFieldError('first')).toEqual(['first required'])

      items.value = [second, first, third]
      await nextTick()
      expect(names()).toEqual(['second', 'first', 'third'])
      expect(input('second')).not.toBe(initialSecond)
      expect(input('second').props.value).toBe('edited second')
      expect(input('first')).toBe(initialFirst)
      expect(api.getFieldError('first')).toEqual(['first required'])
      expect(api.isFieldTouched('second')).toBe(false)
      input('first').props.edit('valid first')
      await nextTick()
      await expect(api.validateFields()).resolves.toEqual({
        first: 'valid first',
        second: 'edited second',
        third: 'edited third',
      })
      expect(api.getFieldError('first')).toEqual([])

      api.resetFields()
      await nextTick()
      expect(model).toEqual({
        first: 'original first',
        second: 'edited second',
        third: 'original third',
      })
      expect(api.isFieldTouched('first')).toBe(false)
      expect(api.isFieldTouched('third')).toBe(false)
      expect(input('first').props.value).toBe('original first')
      expect(input('second').props.value).toBe('edited second')
      expect(input('third').props.value).toBe('original third')
    } finally {
      app.unmount()
    }
  })
})
