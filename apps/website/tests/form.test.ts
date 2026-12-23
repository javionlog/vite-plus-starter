import type { Component } from 'vue'
import { Checkbox, Input } from 'antdv-next'
import { describe, expect, test } from 'vite-plus/test'
import { createSSRApp, h } from 'vue'
import { defineComponent } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { components } from '../src/components/form/components'
import GlForm from '../src/components/form/index.vue'
import GlInput from '../src/components/input/index.vue'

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
        render: () => h(GlForm, { modelValue: model, items }),
      }),
    )

    expect(html).toContain('Name')
    expect(html).toContain('ant-form-item-required')
  })

  test('renders the v-model value', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, { modelValue: { name: 'Bob' }, items: [{ name: 'name', component: 'input' }] }),
      }),
    )

    expect(html).toContain('value="Bob"')
  })

  test('renders render function and Vue component items', async () => {
    const items = [
      { label: 'Render', component: () => h('span', 'Render content') },
      {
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
      { label: 'Input', component: 'input' },
      { label: 'Select', component: 'select' },
      { label: 'Date range', component: 'dateRangePicker' },
      { label: 'Checkbox', component: 'checkbox' },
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
            modelValue: { user: { name: 'Alice' }, enabled: true },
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

  test('binds the model value to a rendered GlInput', async () => {
    const original = { user: { name: 'Alice' } }
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(GlForm, {
            modelValue: original,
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
            modelValue: { enabled: true },
            items: [{ name: 'enabled', component: () => h(components.checkbox) }],
          }),
      }),
    )
    expect(html).toContain('ant-checkbox-checked')
  })

  test('passes object configuration props to the selected control', async () => {
    const items = [
      { component: { is: 'input', props: { placeholder: 'Enter name', disabled: true } } },
      { component: { is: 'select', props: { placeholder: 'Choose an option' } } },
      { component: { is: 'checkbox', props: { checked: true } } },
    ] as const
    const html = await renderToString(
      createSSRApp({ render: () => h(GlForm, { items: [...items] }) }),
    )

    expect(html).toContain('placeholder="Enter name"')
    expect(html).toContain('disabled')
    expect(html).toContain('Choose an option')
    expect(html).toContain('ant-checkbox-checked')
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
      createSSRApp({ render: () => h(GlForm, { items: [{ component: component as Component }] }) }),
    )

    expect(html).toContain('Custom component')
  })
})
