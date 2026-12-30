import type { ComponentPublicInstance } from 'vue'
import { describe, expect, test, vi } from 'vite-plus/test'
import { createRenderer, defineComponent, h, nextTick, ref } from 'vue'
import { forwardRef } from '../../src/utils/forward-ref'

describe('forwardRef', () => {
  test('forwards current properties and binds methods to the instance', () => {
    const { exposed, setRef } = forwardRef<{
      value: number
      read: () => number
    }>()
    const instance = {
      $: {},
      value: 1,
      read() {
        return this.value
      },
    }

    setRef(instance as unknown as ComponentPublicInstance)
    instance.value = 2

    expect(exposed.value).toBe(2)
    expect(exposed.read()).toBe(2)
  })

  test('replaces and clears forwarded properties when the instance changes', () => {
    const { exposed, setRef } = forwardRef<Record<string, unknown>>()
    setRef({ $: {}, oldValue: 1 } as unknown as ComponentPublicInstance)
    setRef({ $: {}, newValue: 2 } as unknown as ComponentPublicInstance)

    expect(exposed).not.toHaveProperty('oldValue')
    expect(exposed.newValue).toBe(2)

    setRef(null)
    expect(Object.keys(exposed)).toEqual([])
  })

  test('ignores DOM elements after clearing the previous instance', () => {
    const { exposed, setRef } = forwardRef<Record<string, unknown>>()
    setRef({ $: {}, value: 1 } as unknown as ComponentPublicInstance)
    setRef({} as Element)

    expect(Object.keys(exposed)).toEqual([])
  })

  test('does not enumerate component instances', () => {
    const { exposed, setRef } = forwardRef<{ read: () => number }>()
    const instance = new Proxy(
      { $: {}, read: () => 42 },
      {
        ownKeys: () => {
          throw new Error('component keys must not be enumerated')
        },
      },
    )

    setRef(instance as unknown as ComponentPublicInstance)

    expect(exposed.read()).toBe(42)
  })

  test('forwards exposed methods through mounted wrappers without Vue warnings', async () => {
    const renderer = createRenderer<any, any>({
      createElement: type => ({ type, children: [] }),
      createText: text => ({ text }),
      createComment: text => ({ text }),
      setText: (node, text) => (node.text = text),
      setElementText: (node, text) => (node.text = text),
      parentNode: node => node.parent ?? null,
      nextSibling: () => null,
      insert: (node, parent) => {
        node.parent = parent
        parent.children.push(node)
      },
      remove: () => {},
      patchProp: () => {},
    })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const count = ref(1)
    const Child = defineComponent({
      setup(_props, { expose }) {
        expose({ count, read: () => count.value })
        return () => h('div')
      },
    })
    const Wrapper = defineComponent({
      setup(_props, { expose }) {
        const { exposed, setRef } = forwardRef<{ count: number; read: () => number }>()
        expose(exposed)
        return () => h(Child, { ref: setRef })
      },
    })
    const Outer = defineComponent({
      setup(_props, { expose }) {
        const { exposed, setRef } = forwardRef<{ count: number; read: () => number }>()
        expose(exposed)
        return () => h(Wrapper, { ref: setRef })
      },
    })
    const root = { children: [] }
    const app = renderer.createApp(Outer)
    try {
      const instance = app.mount(root) as ComponentPublicInstance & {
        count: number
        read: () => number
      }
      expect(instance.read()).toBe(1)
      count.value = 2
      await nextTick()
      expect(instance.count).toBe(2)
      expect(instance.read()).toBe(2)
      expect(instance.$el).toBe(root.children[0])
      expect(warn).not.toHaveBeenCalled()
      app.unmount()
      expect(instance.read).toBeUndefined()
    } finally {
      warn.mockRestore()
    }
  })
})
