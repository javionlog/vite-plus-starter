import * as antdv from 'antdv-next'
import { describe, expect, test, vi } from 'vite-plus/test'
import * as vue from 'vue'
import { createRenderer, defineComponent, h, nextTick, ref, ssrContextKey } from 'vue'
import { compileTemplate, parse } from 'vue/compiler-sfc'
import GlForm from '../../../src/components/form/index.vue'
import formSource from '../../../src/components/form/index.vue?raw'
import gridItemSource from '../../../src/components/grid-item/index.vue?raw'
import GlGridItem from '../../../src/components/grid-item/index.vue'
import gridSource from '../../../src/components/grid/index.vue?raw'
import GlGrid from '../../../src/components/grid/index.vue'
import GlSearch from '../../../src/components/search/index.vue'
import searchSource from '../../../src/components/search/index.vue?raw'

const screenBreakpoint = ref('lg')
vi.mock('@/composables', () => ({
  useScreen: () => ({ breakpoint: screenBreakpoint }),
}))

// Vite loads SFCs with SSR-only templates in this test environment. Compile the
// actual templates for the client while retaining the original setup bindings.
for (const [component, source] of [
  [GlForm, formSource],
  [GlGrid, gridSource],
  [GlGridItem, gridItemSource],
  [GlSearch, searchSource],
] as const) {
  const setup = (component as any).setup
  ;(component as any).setup = (props: any, context: any) => {
    const bindings = setup(props, context)
    const bindingMetadata = Object.fromEntries(
      Object.keys(bindings).map(key => [key, 'setup-maybe-ref' as const]),
    )
    const result = compileTemplate({
      source: parse(source).descriptor.template!.content,
      filename: 'client-test.vue',
      id: 'client-test',
      compilerOptions: {
        mode: 'function',
        bindingMetadata: bindingMetadata as NonNullable<
          Parameters<typeof compileTemplate>[0]['compilerOptions']
        >['bindingMetadata'],
      },
    })
    // The compiler generates the render function from the project's own template.
    // oxlint-disable-next-line typescript/no-implied-eval
    ;(component as any).render = new Function('Vue', result.code)(vue)
    return bindings
  }
}

const observations = vi.hoisted(() => ({
  renders: new Map<string, number>(),
  nextItem: 0,
  gridRenders: 0,
}))

vi.mock('antdv-next', async importOriginal => {
  const original = await importOriginal<typeof import('antdv-next')>()
  const { defineComponent, getCurrentInstance, h } = await import('vue')
  return {
    ...original,
    Form: defineComponent({
      props: ['model'],
      setup(_props, { slots }) {
        return () => h('form', slots.default?.())
      },
    }),
    FormItem: defineComponent({
      inheritAttrs: false,
      props: ['name'],
      setup(props, { attrs, slots }) {
        const instance = getCurrentInstance()!
        const id = ++observations.nextItem
        return () =>
          h(
            'form-item',
            {
              name: props.name,
              id,
              forwardedKey: instance.vnode.key,
              ...attrs,
            },
            slots.default?.(),
          )
      },
    }),
    Input: defineComponent({
      inheritAttrs: false,
      props: ['value'],
      emits: ['update:value'],
      setup(props, { attrs, emit }) {
        return () => {
          const field = String(attrs['data-field'])
          observations.renders.set(field, (observations.renders.get(field) ?? 0) + 1)
          return h('input', {
            ...attrs,
            value: props.value,
            edit: (value: string) => emit('update:value', value),
          })
        }
      },
    }),
    Button: defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs, slots }) {
        return () => h('button', attrs, slots.default?.())
      },
    }),
  }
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

const gridRender = (GlGrid as any).setup
;(GlGrid as any).setup = (props: any, context: any) => {
  const bindings = gridRender(props, context)
  vue.onBeforeMount(() => observations.gridRenders++)
  vue.onBeforeUpdate(() => observations.gridRenders++)
  return bindings
}

function descendants(root: TestNode, type: string): TestNode[] {
  return [
    ...(root.type === type ? [root] : []),
    ...root.children.flatMap(child => descendants(child, type)),
  ]
}

function mount(render: () => ReturnType<typeof h>) {
  const root = node('root')
  const app = renderer.createApp(defineComponent({ render }))
  app.component('GlGrid', GlGrid)
  app.component('GlGridItem', GlGridItem)
  app.component('GlForm', GlForm)
  app.component('GlButton', (antdv as any).Button)
  app.component('AForm', (antdv as any).Form)
  app.component('AFormItem', (antdv as any).FormItem)
  // SFCs loaded by the test runner are SSR-transformed even when mounted here.
  app.provide(ssrContextKey, { modules: new Set() })
  app.mount(root)
  return { root, unmount: () => app.unmount() }
}

function input(root: TestNode, field: string) {
  const found = descendants(root, 'input').find(item => item.props['data-field'] === field)
  expect(found, `input ${field}`).toBeDefined()
  return found!
}

function itemIds(root: TestNode) {
  return Object.fromEntries(
    descendants(root, 'form-item').map(item => [
      descendants(item, 'input')[0]?.props['data-field'],
      item.props.id,
    ]),
  )
}

describe('GlForm client interactions', () => {
  test('reacts to edits, model replacement and external nested writes', async () => {
    observations.renders.clear()
    const original = { user: { name: 'Alice' }, other: 'untouched' }
    const model = ref(original)
    const listener = vi.fn()
    const items = [
      {
        name: 'user.name',
        component: { is: 'input', props: { 'data-field': 'name', 'onUpdate:value': listener } },
      },
      { name: 'other', component: { is: 'input', props: { 'data-field': 'other' } } },
    ]
    const view = mount(() => h(GlForm, { model: model.value, items } as any))
    try {
      expect(input(view.root, 'name').props.value).toBe('Alice')
      expect(input(view.root, 'other').props.value).toBe('untouched')
      const nameRenders = observations.renders.get('name')!
      const otherRenders = observations.renders.get('other')!

      input(view.root, 'name').props.edit('Bob')
      await nextTick()
      expect(model.value.user.name).toBe('Bob')
      expect(input(view.root, 'name').props.value).toBe('Bob')
      expect(listener).toHaveBeenCalledWith('Bob')
      expect(observations.renders.get('name')).toBe(nameRenders + 1)
      expect(observations.renders.get('other')).toBe(otherRenders)

      model.value.user.name = 'Carol'
      await nextTick()
      expect(input(view.root, 'name').props.value).toBe('Carol')
      expect(observations.renders.get('other')).toBe(otherRenders)

      const oldModel = model.value
      model.value = { user: { name: 'Dana' }, other: 'new' }
      await nextTick()
      expect(input(view.root, 'name').props.value).toBe('Dana')
      expect(input(view.root, 'other').props.value).toBe('new')
      input(view.root, 'name').props.edit('Eve')
      await nextTick()
      expect(model.value.user.name).toBe('Eve')
      expect(oldModel.user.name).toBe('Carol')
      expect(input(view.root, 'name').props.value).toBe('Eve')
    } finally {
      view.unmount()
    }
  })

  test('preserves item state across reorder and uses names as identity', async () => {
    const model = ref({ first: 'A', second: 'B' })
    const first = {
      name: 'first',
      component: { is: 'input', props: { 'data-field': 'first' } },
    }
    const second = {
      name: 'second',
      component: { is: 'input', props: { 'data-field': 'second' } },
    }
    const items = ref([first, second])
    const view = mount(() => h(GlForm, { model: model.value, items: items.value } as any))
    try {
      const initial = descendants(view.root, 'form-item')
      expect(initial.map(item => item.props.name)).toEqual(['first', 'second'])
      const [firstId, secondId] = initial.map(item => item.props.id)
      expect(initial.map(item => item.props.forwardedKey)).toEqual([null, null])

      items.value = [{ ...second }, { ...first }]
      await nextTick()
      const reordered = descendants(view.root, 'form-item')
      expect(reordered.map(item => item.props.name)).toEqual(['second', 'first'])
      expect(reordered.map(item => item.props.id)).toEqual([secondId, firstId])
      expect(input(view.root, 'first').props.value).toBe('A')
      expect(input(view.root, 'second').props.value).toBe('B')

      items.value = [second, { ...first, name: 'first-updated' }]
      await nextTick()
      const reset = descendants(view.root, 'form-item')
      expect(reset[0]!.props.id).toBe(secondId)
      expect(reset[1]!.props.id).not.toBe(firstId)
      expect(reset[1]!.props.forwardedKey).toBeNull()
      expect(descendants(view.root, 'input').map(item => item.props['data-field'])).toEqual([
        'second',
        'first',
      ])
    } finally {
      view.unmount()
    }
  })

  test('uses names for nested item identity across insertion, reorder and removal', async () => {
    const model = ref({
      a: { b: 'nested' },
      'a.b': 'literal',
      users: [{ name: 'first' }, { name: 'second' }],
    })
    const nested = { name: 'a.b', component: { is: 'input', props: { 'data-field': 'nested' } } }
    const literal = {
      name: ['a.b'],
      component: { is: 'input', props: { 'data-field': 'literal' } },
    }
    const first = {
      name: ['users', 0, 'name'],
      component: { is: 'input', props: { 'data-field': 'first' } },
    }
    const second = {
      name: ['users', 1, 'name'],
      component: { is: 'input', props: { 'data-field': 'second' } },
    }
    const items = ref([nested, literal, first])
    const view = mount(() => h(GlForm, { model: model.value, items: items.value } as any))
    try {
      let initial = itemIds(view.root)
      expect(input(view.root, 'nested').props.value).toBe('nested')
      expect(input(view.root, 'literal').props.value).toBe('literal')
      expect(input(view.root, 'first').props.value).toBe('first')
      expect(new Set(Object.values(initial)).size).toBe(3)

      items.value = [{ ...nested, name: ['a', 'b'] }, literal, first]
      await nextTick()
      expect(itemIds(view.root).nested).not.toBe(initial.nested)
      expect(itemIds(view.root).literal).toBe(initial.literal)
      expect(itemIds(view.root).first).toBe(initial.first)

      items.value = [nested, literal, first]
      await nextTick()
      expect(itemIds(view.root).nested).not.toBe(initial.nested)
      initial = itemIds(view.root)

      items.value = [second, first, literal, nested]
      await nextTick()
      const inserted = itemIds(view.root)
      expect(Object.keys(inserted)).toEqual(['second', 'first', 'literal', 'nested'])
      expect(inserted).toMatchObject(initial)
      expect(inserted.second).not.toBe(initial.first)
      expect(input(view.root, 'second').props.value).toBe('second')

      input(view.root, 'literal').props.edit('literal edited')
      input(view.root, 'first').props.edit('first edited')
      await nextTick()
      expect(model.value['a.b']).toBe('literal edited')
      expect(model.value.a.b).toBe('nested')
      expect(model.value.users[0]!.name).toBe('first edited')
      expect(model.value.users[1]!.name).toBe('second')

      items.value = [nested, second, literal]
      await nextTick()
      expect(itemIds(view.root)).toEqual({
        nested: initial.nested,
        second: inserted.second,
        literal: initial.literal,
      })
      expect(descendants(view.root, 'input').map(item => item.props['data-field'])).toEqual([
        'nested',
        'second',
        'literal',
      ])

      items.value = [nested, second, literal, first]
      await nextTick()
      expect(itemIds(view.root).first).not.toBe(initial.first)
      expect(input(view.root, 'first').props.value).toBe('first edited')
    } finally {
      view.unmount()
    }
  })

  test('GlSearch keeps its grid stable while the required status is unchanged', async () => {
    observations.gridRenders = 0
    const model = ref({ name: 'Alice' })
    const items = [
      { name: 'name', required: true, component: { is: 'input', props: { 'data-field': 'name' } } },
    ]
    const view = mount(() => h(GlSearch, { model: model.value, items } as any))
    try {
      const search = () =>
        descendants(view.root, 'button').find(button => button.props['aria-label'] === 'Search')!
      expect(search().props.disabled).toBe(false)
      const gridRenders = observations.gridRenders
      expect(gridRenders).toBeGreaterThan(0)
      input(view.root, 'name').props.edit('Bob')
      await nextTick()
      expect(search().props.disabled).toBe(false)
      expect(observations.gridRenders).toBe(gridRenders)
      input(view.root, 'name').props.edit('')
      await nextTick()
      expect(search().props.disabled).toBe(true)
      input(view.root, 'name').props.edit('Carol')
      await nextTick()
      expect(search().props.disabled).toBe(false)
    } finally {
      view.unmount()
    }
  })

  test('GlSearch recomputes layout and required state after item and breakpoint changes', async () => {
    const model = ref({ first: 'ok', second: '' })
    const items = ref<any[]>([
      { name: 'first', gridItem: { column: { span: 2 } } },
      { name: 'second', required: true, gridItem: { column: { span: 2 } } },
      { name: 'third', label: 'Third' },
    ])
    const columns = { xs: 1, sm: 2, md: 3, lg: 3, xl: 4, '2xl': 6 }
    const view = mount(() =>
      h(GlSearch, { model: model.value, items: items.value, grid: { columns } } as any),
    )
    const search = () =>
      descendants(view.root, 'button').find(button => button.props['aria-label'] === 'Search')!
    const expand = () =>
      descendants(view.root, 'button').find(button => button.props['aria-label'] === 'Expand')
    const gridItems = () =>
      descendants(view.root, 'div').filter(item =>
        String(item.props.class).includes('gl-grid-item'),
      )
    try {
      expect(expand()).toBeDefined()
      expect(search().props.disabled).toBe(true)
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        'none',
        'none',
      ])

      items.value[1].hidden = true
      await nextTick()
      expect(search().props.disabled).toBe(true)
      expect(expand()).toBeUndefined()
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        'none',
        undefined,
      ])

      items.value[1].hidden = false
      items.value[1].gridItem.hidden = true
      await nextTick()
      expect(search().props.disabled).toBe(true)
      expect(expand()).toBeUndefined()

      items.value[1].gridItem.hidden = false
      screenBreakpoint.value = 'xl'
      await nextTick()
      expect(search().props.disabled).toBe(true)
      expect(expand()).toBeDefined()
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        undefined,
        'none',
      ])

      expand()!.props.onClick()
      await nextTick()
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        undefined,
        undefined,
      ])
      descendants(view.root, 'button')
        .find(button => button.props['aria-label'] === 'Collapse')!
        .props.onClick()
      await nextTick()

      screenBreakpoint.value = 'xs'
      await nextTick()
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        'none',
        'none',
      ])
    } finally {
      screenBreakpoint.value = 'lg'
      view.unmount()
    }
  })

  test('GlGrid recalculates placement after an independent slot update', async () => {
    const items = ref([
      { id: 'first', column: { span: 2 }, hidden: false },
      { id: 'second', column: { span: 2 }, hidden: false },
      { id: 'third', column: { span: 1 }, hidden: false },
    ])
    const view = mount(() =>
      h(
        GlGrid,
        { columns: 3 },
        {
          default: ({ getItemProps }: any) =>
            items.value.map(item =>
              h(GlGridItem, { ...getItemProps(item), key: item.id }, () => item.id),
            ),
        },
      ),
    )
    const gridItems = () =>
      descendants(view.root, 'div').filter(item =>
        String(item.props.class).includes('gl-grid-item'),
      )
    try {
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        'none',
        'none',
      ])
      items.value[1]!.hidden = true
      await nextTick()
      expect(gridItems().map(item => item.props.style?.display)).toEqual([
        undefined,
        undefined,
        undefined,
      ])
    } finally {
      view.unmount()
    }
  })
})
