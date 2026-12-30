import { afterEach, describe, expect, test, vi } from 'vite-plus/test'
import { createRenderer, h, nextTick, shallowRef, toRaw, useTemplateRef } from 'vue'
import { useScreen } from '../../src/composables/use-screen'

type Node = { style?: Record<string, string>; children: Node[] }

const renderer = createRenderer<Node, Node>({
  createElement: () => ({ children: [] }),
  createText: () => ({ children: [] }),
  createComment: () => ({ children: [] }),
  setText: () => {},
  setElementText: () => {},
  parentNode: () => null,
  nextSibling: () => null,
  insert: (child, parent) => parent.children.push(child),
  remove: () => {},
  patchProp: (node, key, _, value) => {
    if (key === 'style') node.style = value
  },
})

class MockResizeObserver {
  static instances: MockResizeObserver[] = []
  target?: Element
  disconnected = false
  private callback: ResizeObserverCallback

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback
    MockResizeObserver.instances.push(this)
  }

  observe(target: Element) {
    this.target = target
  }

  disconnect() {
    this.disconnected = true
  }

  unobserve() {}

  resize(width: number) {
    this.callback([{ contentRect: { width } } as ResizeObserverEntry], this as ResizeObserver)
  }
}

afterEach(() => {
  MockResizeObserver.instances = []
  vi.unstubAllGlobals()
})

describe('useScreen', () => {
  test('observes a template ref after mounting and updates its breakpoint', async () => {
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
    const root: Node = { children: [] }
    let screen!: ReturnType<typeof useScreen>
    const app = renderer.createApp({
      setup() {
        const target = useTemplateRef<HTMLElement>('grid')
        screen = useScreen(target)
        return () => h('div', { ref: 'grid' })
      },
    })
    app.mount(root)

    const grid = root.children[0]
    const observer = MockResizeObserver.instances[0]
    expect(toRaw(observer.target)).toBe(grid)

    observer.resize(500)
    await nextTick()
    expect(screen.breakpoint.value).toBe('xs')

    observer.resize(800)
    await nextTick()
    expect(screen.breakpoint.value).toBe('md')

    app.unmount()
    expect(observer.disconnected).toBe(true)
  })

  test('switches observation when the target ref changes', async () => {
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
    const first = {} as HTMLElement
    const second = {} as HTMLElement
    const target = shallowRef<HTMLElement | null>(first)
    let screen!: ReturnType<typeof useScreen>
    const app = renderer.createApp({
      setup() {
        screen = useScreen(target)
        return () => h('div')
      },
    })
    app.mount({ children: [] })

    const initialObserver = MockResizeObserver.instances[0]
    initialObserver.resize(511)
    await nextTick()
    expect(screen.breakpoint.value).toBe('xs')
    expect(screen.isMobile.value).toBe(true)

    target.value = second
    await nextTick()
    expect(initialObserver.disconnected).toBe(true)
    const nextObserver = MockResizeObserver.instances[1]
    expect(nextObserver.target).toBe(second)
    nextObserver.resize(512)
    await nextTick()
    expect(screen.breakpoint.value).toBe('sm')

    target.value = null
    await nextTick()
    expect(nextObserver.disconnected).toBe(true)
    expect(screen.screenWidth.value).toBeUndefined()
    app.unmount()
  })

  test('uses viewport width consistently when no target is supplied', async () => {
    const listeners = new Map<string, () => void>()
    const window = {
      innerWidth: 500,
      addEventListener: (event: string, callback: () => void) => listeners.set(event, callback),
      removeEventListener: (event: string) => listeners.delete(event),
    }
    vi.stubGlobal('window', window)
    let screen!: ReturnType<typeof useScreen>
    const app = renderer.createApp({
      setup() {
        screen = useScreen()
        return () => h('div')
      },
    })
    app.mount({ children: [] })
    await nextTick()
    expect(screen.breakpoint.value).toBe('xs')

    window.innerWidth = 768
    listeners.get('resize')?.()
    await nextTick()
    expect(screen.breakpoint.value).toBe('md')

    app.unmount()
    expect(listeners.has('resize')).toBe(false)
  })
})
