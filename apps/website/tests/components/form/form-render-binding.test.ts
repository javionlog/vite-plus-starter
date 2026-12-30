import { describe, expect, test, vi } from 'vite-plus/test'
import { createSSRApp, h, mergeProps, shallowRef } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlForm from '../../../src/components/form/index.vue'
import { useFormControls } from '../../../src/components/form/use-form-controls'
import GlInput from '../../../src/components/input/index.vue'
import GlSearch from '../../../src/components/search/index.vue'

vi.mock('antdv-next', async importOriginal => {
  const original = await importOriginal<typeof import('antdv-next')>()
  const { defineComponent, h, onServerPrefetch } = await import('vue')
  return {
    ...original,
    Input: defineComponent({
      props: ['value'],
      emits: ['update:value'],
      setup(props, { emit, attrs }) {
        onServerPrefetch(() => emit('update:value', 'Bob'))
        return () => h('input', { ...attrs, value: props.value })
      },
    }),
  }
})

vi.mock('../../../src/components/input/index.vue', async () => {
  const { defineComponent, h, onServerPrefetch } = await import('vue')
  return {
    default: defineComponent({
      name: 'GlInput',
      props: ['value'],
      emits: ['update:value'],
      setup(props, { emit, attrs }) {
        onServerPrefetch(() => emit('update:value', 'Bob'))
        return () => h('input', { ...attrs, value: props.value })
      },
    }),
  }
})

describe('rendered form control binding', () => {
  test('preserves vnode and attrs listeners before updating the model', async () => {
    const model = shallowRef<Record<string, unknown>>({ name: 'Alice' })
    const calls: string[] = []
    const { RenderControl } = useFormControls(model)

    await renderToString(
      createSSRApp({
        render: () =>
          h(RenderControl, {
            item: {
              name: 'name',
              component: () =>
                h(
                  GlInput,
                  mergeProps(
                    { 'onUpdate:value': () => calls.push('vnode-1') },
                    { 'onUpdate:value': () => calls.push('vnode-2') },
                  ),
                ),
            },
            'onUpdate:value': () => calls.push('attrs'),
          }),
      }),
    )

    expect(calls).toEqual(['vnode-1', 'vnode-2', 'attrs'])
    expect(model.value.name).toBe('Bob')
  })

  test('preserves listeners when no model binding is available', async () => {
    const model = shallowRef<Record<string, unknown> | undefined>(undefined)
    const vnodeListener = vi.fn()
    const attrsListener = vi.fn()
    const { RenderControl } = useFormControls(model)

    await renderToString(
      createSSRApp({
        render: () =>
          h(RenderControl, {
            item: {
              name: 'name',
              component: () => h(GlInput, { 'onUpdate:value': vnodeListener }),
            },
            'onUpdate:value': attrsListener,
          }),
      }),
    )

    expect(vnodeListener).toHaveBeenCalledOnce()
    expect(attrsListener).toHaveBeenCalledOnce()
    expect(model.value).toBeUndefined()
  })

  test('updates the passed model in place while retaining the control listener', async () => {
    const original = { user: { name: 'Alice' }, other: { untouched: true } }
    const listener = vi.fn()
    const update = vi.fn()
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            model: original,
            'onUpdate:modelValue': update,
            items: [
              {
                name: 'user.name',
                preserve: true,
                component: () => h(GlInput, { placeholder: 'Name', 'onUpdate:value': listener }),
              },
            ],
          }),
      }),
    )

    expect(html).toContain('value="Alice"')
    expect(html).toContain('placeholder="Name"')
    expect(listener).toHaveBeenCalledOnce()
    expect(listener).toHaveBeenCalledWith('Bob')
    expect(update).not.toHaveBeenCalled()
    expect(original.user.name).toBe('Bob')
  })

  test('updates the model passed through GlSearch', async () => {
    const model = { name: 'Alice' }
    const update = vi.fn()
    await renderToString(
      createSSRApp({
        render: () =>
          h(GlSearch, {
            model,
            'onUpdate:modelValue': update,
            items: [{ name: 'name', preserve: true, component: 'input' }],
          }),
      }),
    )

    expect(model.name).toBe('Bob')
    expect(update).not.toHaveBeenCalled()
  })
})
