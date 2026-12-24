import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { describe, expect, test } from 'vite-plus/test'
import { createRenderer, defineComponent, h, mergeProps, nextTick, ref } from 'vue'
import { compileTemplate, parse } from 'vue/compiler-sfc'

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

describe('component client slots', () => {
  const components = [
    'button',
    'auto-complete',
    'cascader',
    'cascader-panel',
    'checkbox',
    'checkbox-group',
    'color-picker',
    'date-month-picker',
    'date-picker',
    'date-quarter-picker',
    'date-range-picker',
    'date-week-picker',
    'date-year-picker',
    'input',
    'input-number',
    'input-otp',
    'input-password',
    'input-search',
    'mentions',
    'radio',
    'radio-group',
    'rate',
    'segmented',
    'select',
    'slider',
    'switch',
    'text-area',
    'time-picker',
    'time-range-picker',
    'transfer',
    'tree-select',
    'upload',
    'upload-dragger',
  ]

  test.each(components)('%s updates conditional slots after mounting', async component => {
    const { descriptor } = parse(
      await readFile(resolve('src/components', component, 'index.vue'), 'utf8'),
    )
    const upstream = descriptor.template!.content.match(/<([A-Z]\w*)\s/)![1]!
    const compiled = compileTemplate({
      source: descriptor.template!.content,
      filename: `${component}.vue`,
      id: 'test',
      compilerOptions: {
        expressionPlugins: ['typescript'],
        bindingMetadata: {
          [upstream]: 'setup-const',
          slots: 'setup-const',
          forwardedSlots: 'setup-const',
          mergeProps: 'setup-const',
          props: 'setup-reactive-const',
          setRef: 'setup-const',
        } as NonNullable<
          Parameters<typeof compileTemplate>[0]['compilerOptions']
        >['bindingMetadata'],
      },
    })
    const vue = await import('vue')
    const names = compiled.code.match(/import \{ ([^}]+) \} from "vue"/)![1]!
    const imports = names
      .split(', ')
      .map(name => name.replace(' as ', ': '))
      .join(', ')
    const code = compiled.code
      .replace(/import \{ [^}]+ \} from "vue"/, '')
      .replace('export function render', 'function render')
      .replaceAll('scope as any', 'scope')
      .replaceAll('slots as any', 'slots')
      .replaceAll('name as keyof typeof $setup.slots', 'name')
      .replaceAll('name as keyof typeof slots', 'name')
      .replaceAll('name as keyof Slots', 'name')
    // oxlint-disable-next-line typescript/no-implied-eval
    const render = new Function('Vue', `const { ${imports} } = Vue; ${code}; return render`)(vue)
    const Upstream = defineComponent({
      inheritAttrs: false,
      setup(_props, { slots }) {
        return () => h('button', {}, [slots.icon?.({ label: 'scoped' }), slots.default?.()])
      },
    })
    const Wrapper = defineComponent({
      inheritAttrs: false,
      setup(_props, context) {
        return () =>
          render(
            { $attrs: context.attrs, $slots: context.slots },
            [],
            {},
            {
              [upstream]: Upstream,
              slots: context.slots,
              forwardedSlots: context.slots,
              mergeProps,
              props: {},
              setRef: () => {},
            },
          )
      },
    })
    const visible = ref(false)
    const Parent = defineComponent({
      setup() {
        return () =>
          h(
            Wrapper,
            {},
            visible.value
              ? { icon: (scope: { label: string }) => h('i', scope.label) }
              : { default: () => 'Search' },
          )
      },
    })
    const root: TestNode = { type: 'root', children: [] }
    const app = renderer.createApp(Parent)
    try {
      app.mount(root)
      expect(contains(root, 'i')).toBe(false)
      visible.value = true
      await nextTick()
      expect(contains(root, 'i')).toBe(true)
      expect(containsText(root, 'scoped')).toBe(true)
      visible.value = false
      await nextTick()
      expect(contains(root, 'i')).toBe(false)
    } finally {
      app.unmount()
    }
  })
})
