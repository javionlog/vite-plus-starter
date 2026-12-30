import type { FormItemProps } from '../../../src/components/form/type'
import { Checkbox, Input } from 'antdv-next'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { defineComponent } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { components } from '../../../src/components/form/components'
import GlForm from '../../../src/components/form/index.vue'
import GlInput from '../../../src/components/input/index.vue'

describe('GlForm', () => {
  test('registers the wrapped controls', () => {
    expect(components.input).toBe(GlInput)
    expect(components.input).not.toBe(Input)
    expect(components.checkbox).not.toBe(Checkbox)
  })

  test('renders form item configuration', async () => {
    const model = { name: 'Alice' }
    const items = [{ name: 'name', label: 'Name', required: true }]
    const html = await renderToString(
      createSSRApp({
        render: () => h(GlForm, { model, items }),
      }),
    )

    expect(html).toContain('Name')
    expect(html).toContain('ant-form-item-required')
  })

  test('renders all form items in a configurable grid by default', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            grid: { columns: 2, gap: [8, 12], alignItems: 'start' },
            items: [
              { name: 'first', label: 'First', gridItem: { column: { span: 1, offset: 1 } } },
              { name: 'second', label: 'Second' },
              { name: 'third', label: 'Third' },
            ],
          }),
      }),
    )

    expect(html).toContain('gl-grid')
    expect(html).toContain('gl-form-grid')
    expect(html).toContain('grid-template-columns:repeat(2, 1fr)')
    expect(html).toContain('gap:8px 12px')
    expect(html).toContain('align-items:start')
    expect(html).toContain('grid-column:span 2')
    expect(html).toContain('margin-left:calc((100% + 12px) / 2 * 1)')
    expect(html).toContain('Third')
    expect(html).not.toContain('display:none')
    expect(html).not.toContain('griditem=')
    expect(html).not.toContain(' grid=')
  })

  test('applies collapsed and explicit grid item props', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            grid: { columns: 2, collapsed: true },
            items: [
              {
                name: 'first',
                label: 'First',
                gridItem: { gridColumn: 'span 2', marginLeft: '5px' },
              },
              { name: 'second', label: 'Second', gridItem: { hidden: true } },
              { name: 'third', label: 'Third', gridItem: { hidden: false } },
            ],
          }),
      }),
    )

    expect(html).toContain('grid-column:span 2;margin-left:5px')
    expect(html.match(/display:none/g)).toHaveLength(2)
    expect(html).toContain('Third')
  })

  test('renders the model value', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, { model: { name: 'Bob' }, items: [{ name: 'name', component: 'input' }] }),
      }),
    )

    expect(html).toContain('value="Bob"')
  })

  test('renders render function and Vue component items', async () => {
    const items = [
      { name: 'render', label: 'Render', component: () => h('span', 'Render content') },
      {
        name: 'component',
        label: 'Component',
        component: defineComponent(() => () => h('span', 'Component content')),
      },
    ]
    const html = await renderToString(createSSRApp({ render: () => h(GlForm, { items }) }))

    expect(html).toContain('Render content')
    expect(html).toContain('Component content')
    expect(html).not.toContain('component=')
  })

  test('renders antdv-next controls from string names', async () => {
    const items = [
      { name: 'input', label: 'Input', component: 'input' },
      { name: 'select', label: 'Select', component: 'select' },
      { name: 'dateRange', label: 'Date range', component: 'dateRangePicker' },
      { name: 'checkbox', label: 'Checkbox', component: 'checkbox' },
    ] as const
    const html = await renderToString(
      createSSRApp({ render: () => h(GlForm, { items: [...items] }) }),
    )

    expect(html).toContain('ant-input')
    expect(html).toContain('ant-select')
    expect(html).toContain('ant-picker-range')
    expect(html).toContain('ant-checkbox')
    expect(html).not.toContain('<select></select>')
  })

  test('renders control values from the form model', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            model: { user: { name: 'Alice' }, enabled: true },
            items: [
              { name: 'user.name', component: 'input' },
              { name: 'enabled', component: 'checkbox' },
            ],
          }),
      }),
    )

    expect(html).toContain('value="Alice"')
    expect(html).toContain('ant-checkbox-checked')
  })

  test('uses model initial values instead of control defaults', async () => {
    const model = { name: 'Alice', enabled: false }
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            model,
            items: [
              {
                name: 'name',
                preserve: true,
                component: { is: 'input', props: { defaultValue: 'Bob' } },
              },
              {
                name: 'enabled',
                preserve: true,
                component: { is: 'checkbox', props: { defaultChecked: true } },
              },
            ],
          }),
      }),
    )

    expect(html).toContain('value="Alice"')
    expect(html).not.toContain('ant-checkbox-checked')
    expect(model).toEqual({ name: 'Alice', enabled: false })
  })

  test('control defaults do not initialize undefined model fields', async () => {
    const model = { enabled: undefined as boolean | undefined }
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            model,
            items: [
              {
                name: 'enabled',
                preserve: true,
                component: { is: 'checkbox', props: { defaultChecked: true } },
              },
            ],
          }),
      }),
    )

    expect(html).toContain('ant-checkbox-checked')
    expect(model.enabled).toBeUndefined()
  })

  test('binds the model value to a rendered GlInput', async () => {
    const original = { user: { name: 'Alice' } }
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            model: original,
            items: [
              {
                name: 'user.name',
                component: () => h(GlInput, { placeholder: 'Name' }),
              },
            ],
          }),
      }),
    )

    expect(html).toContain('value="Alice"')
    expect(html).toContain('placeholder="Name"')
    expect(html).toContain('id="user_name"')
  })

  test('binds wrapped controls returned by render functions', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            model: { enabled: true },
            items: [{ name: 'enabled', component: () => h(components.checkbox) }],
          }),
      }),
    )
    expect(html).toContain('ant-checkbox-checked')
  })

  test('passes object configuration props to the selected control', async () => {
    const items = [
      {
        name: 'input',
        component: { is: 'input', props: { placeholder: 'Enter name', disabled: true } },
      },
      { name: 'select', component: { is: 'select', props: { placeholder: 'Choose an option' } } },
      { name: 'checkbox', component: { is: 'checkbox', props: { checked: true } } },
    ] as const
    const html = await renderToString(
      createSSRApp({ render: () => h(GlForm, { items: [...items] }) }),
    )

    expect(html).toContain('placeholder="Enter name"')
    expect(html).toContain('disabled')
    expect(html).toContain('Choose an option')
    expect(html).toContain('ant-checkbox-checked')
  })

  test('passes configured slots to the selected control', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            items: [
              {
                name: 'name',
                component: {
                  is: 'input',
                  props: { placeholder: 'Enter name' },
                  slots: { prefix: () => h('span', 'Configured prefix') },
                },
              },
            ],
            model: { name: 'Alice' },
          }),
      }),
    )

    expect(html).toContain('Configured prefix')
    expect(html).toContain('placeholder="Enter name"')
    expect(html).toContain('value="Alice"')
  })

  test('renders form item content from its existing props', async () => {
    const items = [
      {
        name: 'name',
        label: () => h('span', 'Custom label'),
        tooltip: 'Tooltip content',
        help: () => h('span', 'Custom help'),
        extra: () => h('span', 'Custom extra'),
        component: 'input',
      },
    ] as const
    const html = await renderToString(
      createSSRApp({ render: () => h(GlForm, { items: [...items] }) }),
    )

    expect(html).toContain('Custom label')
    expect(html).toContain('Custom help')
    expect(html).toContain('Custom extra')
    expect(html).toContain('ant-input')
    expect(html).toContain('ant-form-item-tooltip')
  })

  test('does not treat Vue components with an is property as configurations', async () => {
    const component = Object.assign(
      defineComponent({ render: () => h('span', 'Custom component') }),
      { is: 'input' },
    )
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            items: [
              { name: 'custom', component: component as unknown as FormItemProps['component'] },
            ],
          }),
      }),
    )

    expect(html).toContain('Custom component')
  })
})
