import type { Component } from 'vue'
import * as antd from 'antdv-next'
import { describe, expect, test, vi } from 'vite-plus/test'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GlCheckboxGroup from '../../../src/components/checkbox-group/index.vue'
import GlCheckbox from '../../../src/components/checkbox/index.vue'
import GlColorPicker from '../../../src/components/color-picker/index.vue'
import GlRadioGroup from '../../../src/components/radio-group/index.vue'
import GlRadio from '../../../src/components/radio/index.vue'
import GlRate from '../../../src/components/rate/index.vue'
import GlSegmented from '../../../src/components/segmented/index.vue'
import GlSlider from '../../../src/components/slider/index.vue'
import GlSwitch from '../../../src/components/switch/index.vue'
import GlTransfer from '../../../src/components/transfer/index.vue'
import GlUploadDragger from '../../../src/components/upload-dragger/index.vue'
import GlUpload from '../../../src/components/upload/index.vue'

describe('form control wrappers', () => {
  test.each([
    [GlCheckbox, {}, 'ant-checkbox'],
    [GlCheckboxGroup, {}, 'ant-checkbox-group'],
    [GlColorPicker, {}, 'ant-color-picker'],
    [GlRadio, {}, 'ant-radio'],
    [GlRadioGroup, {}, 'ant-radio-group'],
    [GlRate, {}, 'ant-rate'],
    [GlSegmented, { options: ['First'] }, 'ant-segmented'],
    [GlSlider, {}, 'ant-slider'],
    [GlSwitch, {}, 'ant-switch'],
    [GlTransfer, {}, 'ant-transfer'],
    [GlUpload, {}, 'ant-upload'],
    [GlUploadDragger, {}, 'ant-upload-drag'],
  ] as [Component, Record<string, unknown>, string][])(
    'renders the upstream control with attrs',
    async (component, props, className) => {
      const html = await renderToString(
        createSSRApp({ render: () => h(component, { ...props, class: 'custom-control' }) }),
      )
      expect(html).toContain(className)
      expect(html).toContain('custom-control')
    },
  )

  test('preserves default checked values', async () => {
    for (const component of [GlCheckbox, GlRadio, GlSwitch] as Component[]) {
      const html = await renderToString(
        createSSRApp({ render: () => h(component, { defaultChecked: true }) }),
      )
      expect(html).toContain('checked')
    }
  })

  test('forwards scoped slot arguments', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(
            GlCheckboxGroup,
            { options: ['Alpha'] },
            {
              labelRender: ({ item, index }: { item: { value: string }; index: number }) =>
                h('span', `${item.value}-${index}`),
            },
          ),
      }),
    )
    expect(html).toContain('Alpha-0')
  })

  test('forwards object scoped slots from each upstream control', async () => {
    const wrappers: [Component, unknown][] = [
      [GlCheckbox, antd.Checkbox],
      [GlCheckboxGroup, antd.CheckboxGroup],
      [GlColorPicker, antd.ColorPicker],
      [GlRadio, antd.Radio],
      [GlRadioGroup, antd.RadioGroup],
      [GlRate, antd.Rate],
      [GlSegmented, antd.Segmented],
      [GlSlider, antd.Slider],
      [GlSwitch, antd.Switch],
      [GlTransfer, antd.Transfer],
      [GlUpload, antd.Upload],
      [GlUploadDragger, antd.UploadDragger],
    ]
    const node = h('strong', 'node')
    const array = ['a', 'b']
    const scope = { text: 'text', array, node, count: 42, checked: false }
    const slot = vi.fn((value: typeof scope) => h('span', `${value.text}-${value.count}`))
    for (const [index, [wrapper, upstream]] of wrappers.entries()) {
      const spy = defineComponent({
        setup(_props, { slots }) {
          return () => h('div', slots.scoped?.(scope))
        },
      })
      const app = createSSRApp({
        render: () => h(wrapper, wrapper === GlSegmented ? { options: [] } : {}, { scoped: slot }),
      })
      const component = upstream as unknown as { setup: typeof spy.setup }
      const original = component.setup
      try {
        component.setup = spy.setup
        const html = await renderToString(app)
        expect(html).toContain('<span>text-42</span>')
      } finally {
        component.setup = original
      }
      expect(slot).toHaveBeenCalledTimes(index + 1)
      expect(slot).toHaveBeenLastCalledWith(scope)
      const received = slot.mock.lastCall!
      expect(received[0].array).toBe(array)
      expect(received[0].node).toBe(node)
    }
  })

  test('retains upstream Rate default character and explicit boolean characters', async () => {
    const render = (props: Record<string, unknown>) =>
      renderToString(createSSRApp({ render: () => h(GlRate, props) }))
    expect(await render({})).toContain('anticon-star')
    expect(await render({ character: false })).not.toContain('anticon-star')
  })

  test('preserves Transfer selectionsIcon fallback and explicit false', async () => {
    const { ConfigProvider } = await import('antdv-next')
    const render = (props: Record<string, unknown>) =>
      renderToString(
        createSSRApp({
          render: () =>
            h(
              ConfigProvider,
              { transfer: { selectionsIcon: h('i', 'custom-icon') } },
              {
                default: () =>
                  h(GlTransfer, { dataSource: [{ key: 'one', title: 'One' }], ...props }),
              },
            ),
        }),
      )
    expect(await render({})).toContain('custom-icon')
    expect(await render({ selectionsIcon: false })).not.toContain('custom-icon')
  })
})
