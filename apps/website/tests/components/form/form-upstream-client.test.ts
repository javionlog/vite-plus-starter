import type { FormInstance } from 'antdv-next'
import * as antdv from 'antdv-next'
import { afterAll, describe, expect, test, vi } from 'vite-plus/test'
import * as vue from 'vue'
import { createRenderer, defineComponent, h, nextTick, reactive, ref, ssrContextKey } from 'vue'
import { compileTemplate, parse } from 'vue/compiler-sfc'
import { components } from '../../../src/components/form/components'
import GlForm from '../../../src/components/form/index.vue'
import formSource from '../../../src/components/form/index.vue?raw'
import { useFormControls } from '../../../src/components/form/use-form-controls'
import GlGridItem from '../../../src/components/grid-item/index.vue'
import gridItemSource from '../../../src/components/grid-item/index.vue?raw'
import GlGrid from '../../../src/components/grid/index.vue'
import gridSource from '../../../src/components/grid/index.vue?raw'
import GlInput from '../../../src/components/input/index.vue'
import GlSearch from '../../../src/components/search/index.vue'
import searchSource from '../../../src/components/search/index.vue?raw'

vi.mock('antdv-next', async importOriginal => {
  const original = await importOriginal<typeof import('antdv-next')>()
  const { defineComponent, h } = await import('vue')
  return {
    ...original,
    Input: defineComponent({
      inheritAttrs: false,
      props: ['value'],
      emits: ['update:value'],
      setup(props, { attrs, emit, expose }) {
        expose({ focus: () => attrs['data-field'] })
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
// The custom renderer uses plain objects, not browser Element instances.
vi.stubGlobal('Element', class {})
afterAll(() => vi.unstubAllGlobals())

describe('GlForm with upstream Form and FormItem', () => {
  test.each(['form', 'grid'])(
    'Search keeps %s-hidden required fields registered and validated',
    async kind => {
      const model = reactive({ hidden: '', visible: 'ok' })
      const items = ref<any[]>([
        {
          name: 'hidden',
          required: true,
          noStyle: true,
          rules: [{ required: true, message: 'hidden required' }],
          component: { is: 'input', props: { 'data-field': 'hidden' } },
        },
        { name: 'visible', component: 'input' },
      ])
      const form = ref<FormInstance>()
      const root = node('root')
      const app = renderer.createApp(
        defineComponent({
          render: () => h(GlSearch, { ref: form, model, items: items.value } as any),
        }),
      )
      app.component('AForm', antdv.Form)
      app.component('AFormItem', antdv.FormItem)
      app.provide(ssrContextKey, { modules: new Set() })
      app.mount(root)
      const button = () =>
        descendants(root, 'button').find(element => element.props['aria-label'] === 'Search')!
      const input = () =>
        descendants(root, 'input').find(element => element.props['data-field'] === 'hidden')!

      try {
        const control = input()
        expect(button().props.disabled).toBe(true)
        if (kind === 'form') items.value[0].hidden = true
        else items.value[0].gridItem = { hidden: true }
        await nextTick()
        await Promise.resolve()
        if (kind === 'grid') expect(input()).toBe(control)
        expect(model).toEqual({ hidden: '', visible: 'ok' })
        expect(form.value!.getFieldsValue()).toEqual({ hidden: '', visible: 'ok' })
        expect(button().props.disabled).toBe(true)
        const hiddenControl = input()
        // Validate without rendering error animations, which need browser DOM nodes.
        await expect(form.value!.validateFields({ validateOnly: true })).rejects.toMatchObject({
          errorFields: [{ name: ['hidden'], errors: ['hidden required'] }],
        })

        model.hidden = 'filled'
        await nextTick()
        expect(button().props.disabled).toBe(false)
        await expect(form.value!.validateFields({ validateOnly: true })).resolves.toEqual({
          hidden: 'filled',
          visible: 'ok',
        })
        expect(input()).toBe(hiddenControl)
      } finally {
        app.unmount()
      }
    },
  )

  test('binds registered component objects and forwards configured and rendered instances', async () => {
    const model = reactive({ direct: 'A', configured: 'B', rendered: 'C', raw: 'D' })
    const originalRef = ref<any>()
    const form = ref<FormInstance>()
    const items = ref<any[]>([
      { name: 'direct', noStyle: true, preserve: true, component: GlInput },
      {
        name: 'configured',
        noStyle: true,
        preserve: true,
        component: { is: 'input', props: { 'data-field': 'configured' } },
      },
      {
        name: 'rendered',
        noStyle: true,
        preserve: true,
        component: () => h(GlInput, { ref: originalRef, 'data-field': 'rendered' }),
      },
      {
        name: 'raw',
        noStyle: true,
        preserve: true,
        component: () => h(antdv.Input, { 'data-field': 'raw' }),
      },
    ])
    const root = node('root')
    const app = renderer.createApp(
      defineComponent({ render: () => h(GlForm, { ref: form, model, items: items.value } as any) }),
    )
    app.component('GlGrid', GlGrid)
    app.component('GlGridItem', GlGridItem)
    app.component('AForm', antdv.Form)
    app.component('AFormItem', antdv.FormItem)
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    try {
      const controls = descendants(root, 'input')
      expect(controls.map(control => control.props.value)).toEqual(['A', 'B', 'C', undefined])
      controls[0]!.props.edit('direct edit')
      controls[1]!.props.edit('config edit')
      controls[2]!.props.edit('render edit')
      controls[3]!.props.edit('raw edit')
      await nextTick()
      expect(model).toEqual({
        direct: 'direct edit',
        configured: 'config edit',
        rendered: 'render edit',
        raw: 'D',
      })
      expect((form.value!.getFieldInstance('configured') as any).focus()).toBe('configured')
      expect((form.value!.getFieldInstance('rendered') as any).focus()).toBe('rendered')
      expect(originalRef.value.focus()).toBe('rendered')

      items.value[1].component = { is: 'input', props: { 'data-field': 'replacement' } }
      await nextTick()
      expect((form.value!.getFieldInstance('configured') as any).focus()).toBe('replacement')
      items.value = items.value.filter(item => item.name !== 'rendered')
      await nextTick()
      expect(form.value!.getFieldInstance('rendered')).toBeUndefined()
      expect(originalRef.value).toBeNull()
    } finally {
      app.unmount()
    }
  })

  test('renders explicitly configured functional components with props and slots', async () => {
    const functional: vue.FunctionalComponent<{ label: string }> = (props, { attrs, slots }) =>
      h('section', attrs, [props.label, slots.default?.()])
    functional.props = ['label']
    const root = node('root')
    const app = renderer.createApp(
      defineComponent({
        render: () =>
          h(GlForm, {
            items: [
              {
                name: 'custom',
                component: {
                  is: functional,
                  props: { label: 'Functional', 'data-test': 'passed' },
                  slots: { default: () => h('i', 'slot') },
                },
              },
            ],
          } as any),
      }),
    )
    app.component('GlGrid', GlGrid)
    app.component('GlGridItem', GlGridItem)
    app.component('AForm', antdv.Form)
    app.component('AFormItem', antdv.FormItem)
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    try {
      const section = descendants(root, 'section')[0]!
      expect(section.props['data-test']).toBe('passed')
      expect(descendants(section, 'i')[0]!.text).toBe('slot')
      expect(section.children.some(child => child.text === 'Functional')).toBe(true)
    } finally {
      app.unmount()
    }
  })

  test('preserves configured refs alongside upstream component and native element forwarding', async () => {
    const model = reactive({ configured: 'initial' })
    const firstRef = vue.shallowRef<any>(null)
    const replacementRef = vue.shallowRef<any>(null)
    const nativeRef = vi.fn()
    const functional: vue.FunctionalComponent = () => h('textarea')
    const items = vue.shallowRef<any[]>([
      {
        name: 'configured',
        noStyle: true,
        preserve: true,
        component: { is: 'input', props: { ref: firstRef, 'data-field': 'configured' } },
      },
      {
        name: 'native',
        noStyle: true,
        component: { is: functional, props: { ref: nativeRef } },
      },
    ])
    const form = ref<FormInstance>()
    const root = node('root')
    const app = renderer.createApp(
      defineComponent({ render: () => h(GlForm, { ref: form, model, items: items.value } as any) }),
    )
    app.component('GlGrid', GlGrid)
    app.component('GlGridItem', GlGridItem)
    app.component('AForm', antdv.Form)
    app.component('AFormItem', antdv.FormItem)
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    let mounted = true
    try {
      const configured = form.value!.getFieldInstance('configured') as any
      const native = form.value!.getFieldInstance('native') as any
      const textarea = descendants(root, 'textarea')[0]!
      Object.defineProperty(textarea, 'focus', {
        value: function (this: TestNode) {
          return this.type
        },
      })
      expect(firstRef.value.focus()).toBe('configured')
      expect(configured.focus()).toBe('configured')
      expect(nativeRef).toHaveBeenLastCalledWith(textarea, expect.any(Object))
      expect(native.focus()).toBe('textarea')
      expect(descendants(root, 'input')[0]!.props.value).toBe('initial')
      descendants(root, 'input')[0]!.props.edit('updated')
      await nextTick()
      expect(model.configured).toBe('updated')

      items.value = [
        {
          ...items.value[0],
          component: { is: 'input', props: { ref: replacementRef, 'data-field': 'replacement' } },
        },
        items.value[1],
      ]
      await nextTick()
      expect(firstRef.value).toBeNull()
      expect(replacementRef.value.focus()).toBe('replacement')
      expect(configured.focus()).toBe('replacement')

      items.value = [
        { ...items.value[0], component: { is: 'input', props: { 'data-field': 'without-ref' } } },
        items.value[1],
      ]
      await nextTick()
      expect(replacementRef.value).toBeNull()
      expect(configured.focus()).toBe('without-ref')

      app.unmount()
      mounted = false
      expect(nativeRef).toHaveBeenLastCalledWith(null, expect.any(Object))
      expect(configured.focus).toBeUndefined()
      expect(native.focus).toBeUndefined()
    } finally {
      if (mounted) app.unmount()
    }
  })

  test('forwards native element refs and methods without changing component forwarding', async () => {
    const form = ref<FormInstance>()
    const originalRef = vue.shallowRef<TestNode | null>(null)
    const kind = ref<'input' | 'textarea' | 'component'>('input')
    const { ConfigControl, RenderControl } = useFormControls(ref({}))
    const focus = vi.fn(function (this: TestNode) {
      return this.type
    })
    const Child = defineComponent({
      setup(_props, { expose }) {
        expose({ focus: () => 'component' })
        return () => h('div')
      },
    })
    const functional: vue.FunctionalComponent = () => h('input')
    const wrappedChild: vue.FunctionalComponent = () => h(Child)
    const fragment: vue.FunctionalComponent = () => [h('input'), h('input')]
    const root = node('root')
    const app = renderer.createApp(
      defineComponent({
        render: () =>
          h(antdv.Form, { ref: form }, () => [
            h(antdv.FormItem, { name: 'rendered', noStyle: true }, () =>
              h(RenderControl, {
                item: {
                  name: 'rendered',
                  component: () =>
                    kind.value === 'component' ? h(Child) : h(kind.value, { ref: originalRef }),
                },
              }),
            ),
            h(antdv.FormItem, { name: 'functional', noStyle: true }, () =>
              h(ConfigControl, { item: { name: 'functional', component: { is: functional } } }),
            ),
            h(antdv.FormItem, { name: 'wrapped', noStyle: true }, () =>
              h(RenderControl, { item: { name: 'wrapped', component: () => h(wrappedChild) } }),
            ),
            h(antdv.FormItem, { name: 'fragment', noStyle: true }, () =>
              h(ConfigControl, { item: { name: 'fragment', component: { is: fragment } } }),
            ),
          ]),
      }),
    )
    app.provide(ssrContextKey, { modules: new Set() })
    app.mount(root)
    let mounted = true
    try {
      const rendered = form.value!.getFieldInstance('rendered') as any
      const first = originalRef.value!
      Object.defineProperty(first, 'focus', { value: focus })
      Object.defineProperty(first, 'nativeType', {
        get() {
          return this.type
        },
      })
      expect(rendered.focus()).toBe('input')
      expect(focus.mock.instances[0]).toBe(first)
      expect(rendered.nativeType).toBe('input')
      expect('focus' in rendered).toBe(true)
      expect(rendered.$el).toBe(first)

      const functionalInstance = form.value!.getFieldInstance('functional') as any
      const functionalNode = descendants(root, 'input').find(item => item !== first)!
      Object.defineProperty(functionalNode, 'focus', { value: focus })
      expect(functionalInstance.focus()).toBe('input')
      expect(focus.mock.instances[1]).toBe(functionalNode)
      const wrapped = form.value!.getFieldInstance('wrapped') as any
      expect(wrapped.focus).toBeUndefined()
      const wrappedNode = descendants(root, 'div')[0]!
      Object.defineProperty(wrappedNode, 'focus', { value: focus })
      expect(wrapped.focus()).toBe('div')
      expect(focus.mock.instances[2]).toBe(wrappedNode)
      expect((form.value!.getFieldInstance('fragment') as any).focus).toBeUndefined()

      kind.value = 'textarea'
      await nextTick()
      const replacement = originalRef.value!
      expect(replacement).not.toBe(first)
      Object.defineProperty(replacement, 'focus', { value: focus })
      expect(rendered.focus()).toBe('textarea')
      expect(rendered.nativeType).toBeUndefined()

      kind.value = 'component'
      await nextTick()
      expect(originalRef.value).toBeNull()
      expect(rendered.focus()).toBe('component')
      app.unmount()
      mounted = false
      expect(rendered.focus).toBeUndefined()
      expect('focus' in rendered).toBe(false)
    } finally {
      if (mounted) app.unmount()
    }
  })

  test('binds direct wrapped controls using their individual value props', () => {
    const model = reactive({ checked: true, files: ['file'], targets: ['one'] })
    const { getItemControlProps } = useFormControls(ref(model))
    for (const [name, component, valueProp] of [
      ['checked', reactive(components.checkbox), 'checked'],
      ['files', components.upload, 'fileList'],
      ['targets', components.transfer, 'targetKeys'],
    ] as const) {
      const binding = getItemControlProps({ name, component })
      expect(binding[valueProp]).toEqual(model[name])
      ;(binding[`onUpdate:${valueProp}`] as (value: any) => void)(null)
      expect(model[name]).toBeNull()
    }
    expect(getItemControlProps({ name: 'checked', component: antdv.Input }).value).toBeUndefined()
  })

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
