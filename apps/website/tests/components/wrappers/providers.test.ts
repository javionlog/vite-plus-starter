import type {
  AppProps as AntAppProps,
  ConfigProviderProps as AntConfigProviderProps,
} from 'antdv-next'
import type { Plugin } from 'vue'
import type {
  AppExpose,
  AppProps,
  ConfigProviderContext,
  ConfigProviderProps,
  ConfigProviderSlots,
  GlobalConfigProps,
  StyleProviderProps,
  UniqueProviderProps,
} from '../../../src/components'
import { App, ConfigProvider, StyleProvider, UniqueProvider } from 'antdv-next'
import { describe, expect, expectTypeOf, test, vi } from 'vite-plus/test'
import {
  createApp,
  createRenderer,
  createSSRApp,
  defineComponent,
  h,
  nextTick,
  ref,
  ssrContextKey,
} from 'vue'
import { renderToString } from 'vue/server-renderer'
import { GlApp, GlConfigProvider, GlStyleProvider, GlUniqueProvider } from '../../../src/components'
import GlButton from '../../../src/components/button/index.vue'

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

describe('provider wrappers', () => {
  test('preserves static APIs and registers Gl components', () => {
    expect(GlApp.useApp).toBe(App.useApp)
    expect(GlConfigProvider.config).toBe(ConfigProvider.config)
    expect(GlConfigProvider.useConfig).toBe(ConfigProvider.useConfig)
    const app = createApp({})
    app.use(GlApp as unknown as Plugin)
    app.use(GlConfigProvider as unknown as Plugin)
    expect(app.component('GlApp')).toBe(GlApp)
    expect(app.component('GlConfigProvider')).toBe(GlConfigProvider)
  })

  test('provides real app and configuration contexts through nested providers', async () => {
    let api: AppExpose | undefined
    let config: ConfigProviderContext | undefined
    const Child = defineComponent({
      setup() {
        api = GlApp.useApp()
        config = GlConfigProvider.useConfig()
        return () => h(GlButton, {}, () => 'Context button')
      },
    })
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlStyleProvider, { hashPriority: 'high' }, () =>
            h(GlConfigProvider, { prefixCls: 'custom', componentDisabled: true }, () =>
              h(GlUniqueProvider, {}, () => h(GlApp, { component: 'section' }, () => h(Child))),
            ),
          ),
      }),
    )
    expect(html).toContain('<section')
    expect(html).toContain('custom-app')
    expect(html).toContain('custom-btn')
    expect(html).toContain('disabled')
    expect(html).toContain('Context button')
    expect(api?.message.open).toBeTypeOf('function')
    expect(api?.notification.open).toBeTypeOf('function')
    expect(api?.modal.confirm).toBeTypeOf('function')
    expect(config?.componentDisabled.value).toBe(true)
  })

  test('forwards app ref and reactive configuration and slots', async () => {
    const disabled = ref(false)
    const visible = ref(false)
    const appRef = ref<AppExpose>()
    let api: AppExpose | undefined
    let config: ConfigProviderContext | undefined
    const Child = defineComponent({
      setup() {
        api = GlApp.useApp()
        config = GlConfigProvider.useConfig()
        return () => h('span', String(config?.componentDisabled.value))
      },
    })
    vi.stubGlobal('document', { body: null })
    const app = renderer.createApp({
      render: () =>
        h(GlStyleProvider, {}, () =>
          h(GlConfigProvider, { componentDisabled: disabled.value }, () =>
            h(GlUniqueProvider, {}, () =>
              h(GlApp, { component: 'section', ref: appRef }, () =>
                visible.value ? h(Child) : null,
              ),
            ),
          ),
        ),
    })
    app.provide(ssrContextKey, { modules: new Set() })
    const root: Node = { type: 'root', children: [] }
    try {
      app.mount(root)
      expect(appRef.value?.message.open).toBeTypeOf('function')
      visible.value = true
      disabled.value = true
      await nextTick()
      expect(config?.componentDisabled.value).toBe(true)
      expect(appRef.value?.message.open).toBe(api?.message.open)
      expect(appRef.value?.modal.confirm).toBe(api?.modal.confirm)
      disabled.value = false
      await nextTick()
      expect(config?.componentDisabled.value).toBe(false)
    } finally {
      app.unmount()
      vi.unstubAllGlobals()
    }
  })

  test('exposes upstream-compatible types', () => {
    expectTypeOf<AppProps>().toEqualTypeOf<AntAppProps>()
    expectTypeOf<AppExpose>().toEqualTypeOf<ReturnType<typeof App.useApp>>()
    expectTypeOf<ConfigProviderProps>().toEqualTypeOf<AntConfigProviderProps>()
    expectTypeOf<ConfigProviderContext>().toEqualTypeOf<
      ReturnType<typeof ConfigProvider.useConfig>
    >()
    expectTypeOf<GlobalConfigProps>().toEqualTypeOf<Parameters<typeof ConfigProvider.config>[0]>()
    expectTypeOf<StyleProviderProps>().toEqualTypeOf<InstanceType<typeof StyleProvider>['$props']>()
    expectTypeOf<UniqueProviderProps>().toEqualTypeOf<
      InstanceType<typeof UniqueProvider>['$props']
    >()
    expectTypeOf<ConfigProviderSlots>().toHaveProperty('renderEmpty')
  })
})
